
import { NextResponse } from "next/server"
import * as cheerio from "cheerio"
import axios from "axios"

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { mode } = body

        // --- NO WEBSITE MODE ---
        if (mode === "no-website") {
            const { businessName, businessType, socials } = body || {}

            // Simulate real verification time (2.5s)
            await new Promise(resolve => setTimeout(resolve, 2500))

            const socialCount = Array.isArray(socials) ? socials.length : 0

            // Calculate Digital Footprint Score
            // Max score 70 (never 100 without a website)
            let aiScore = 0

            if (socialCount === 0) aiScore = 0 // Ghost
            else if (socialCount <= 2) aiScore = 30 // Borrowed Home light
            else aiScore = 60 // Borrowed Home heavy

            // SEO Score is minimal because they don't have a site
            const seoScore = 10

            return NextResponse.json({
                mode: "no-website",
                businessName,
                scores: {
                    seo: seoScore,
                    ai: aiScore,
                },
                details: {
                    socialCount,
                    socials
                }
            })
        }

        // --- WEBSITE MODE (Existing Logic) ---
        const { url } = body

        if (!url) {
            return NextResponse.json({ error: "URL is required" }, { status: 400 })
        }

        // Ensure URL has protocol
        const targetUrl = url.startsWith("http") ? url : `https://${url}`

        const startTime = Date.now()
        const response = await axios.get(targetUrl, {
            timeout: 10000,
            headers: {
                "User-Agent":
                    "Mozilla/5.0 (compatible; GuelaguetzaBot/1.0; +https://guelaguetza-marketing.com)",
            },
        })
        const responseTime = Date.now() - startTime

        const html = response.data
        const $ = cheerio.load(html)

        // --- SEO TRADITIONAL CHECKS ---
        const title = $("title").text().trim()
        const description = $('meta[name="description"]').attr("content") || ""
        const h1 = $("h1").text().trim()
        const h1Count = $("h1").length
        const images = $("img")
        const imagesWithAlt = $("img[alt]").length

        // --- AI / GEO CHECKS ---
        const jsonLdScripts = $('script[type="application/ld+json"]')
        const hasJsonLd = jsonLdScripts.length > 0
        let entityType = "Desconocido"
        if (hasJsonLd) {
            try {
                const jsonContent = JSON.parse(jsonLdScripts.first().html() || "{}")
                entityType = jsonContent["@type"] || "No definido"
            } catch (e) {
                // Error parsing JSON
            }
        }

        const ogTitle = $('meta[property="og:title"]').attr("content")
        const ogDescription = $('meta[property="og:description"]').attr("content")
        const ogImage = $('meta[property="og:image"]').attr("content")
        const hasOpenGraph = !!(ogTitle && ogDescription && ogImage)

        const twitterCard = $('meta[name="twitter:card"]').attr("content")
        const robots = $('meta[name="robots"]').attr("content")

        // --- SCORING ALGORITHM ---
        let seoScore = 0
        let aiScore = 0

        if (title && title.length > 10 && title.length < 70) seoScore += 20
        else if (title) seoScore += 10

        if (description && description.length > 50 && description.length < 160)
            seoScore += 20
        else if (description) seoScore += 10

        if (h1Count === 1) seoScore += 20
        else if (h1Count > 1) seoScore += 10

        if (images.length > 0) {
            const altRatio = imagesWithAlt / images.length
            if (altRatio > 0.8) seoScore += 20
            else if (altRatio > 0.5) seoScore += 10
        }

        if (responseTime < 1000) seoScore += 20
        else if (responseTime < 2500) seoScore += 10

        // AI/GEO Scoring
        if (hasJsonLd) aiScore += 40
        if (hasOpenGraph) aiScore += 30
        if (twitterCard) aiScore += 10
        if (robots && !robots.includes("noindex")) aiScore += 10
        if (entityType !== "Desconocido") aiScore += 10

        return NextResponse.json({
            mode: "website",
            url: targetUrl,
            responseTime,
            scores: {
                seo: seoScore,
                ai: aiScore,
            },
            details: {
                title: { value: title, status: title ? "good" : "missing" },
                description: { value: description, status: description ? "good" : "missing" },
                h1: { value: h1, count: h1Count, status: h1Count === 1 ? "good" : "warning" },
                images: { total: images.length, withAlt: imagesWithAlt },
                jsonLd: { present: hasJsonLd, type: entityType },
                openGraph: { present: hasOpenGraph },
            },
        })
    } catch (error: any) {
        return NextResponse.json(
            { error: "No se pudo analizar el sitio. Verifica la URL. (" + error.message + ")" },
            { status: 500 }
        )
    }
}
