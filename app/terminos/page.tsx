import Link from "next/link"

export default function TerminosPage() {
    return (
        <div className="min-h-screen bg-background py-20 px-6">
            <div className="max-w-4xl mx-auto space-y-8">
                <h1 className="text-4xl font-bold text-primary">Términos y Condiciones</h1>
                <p className="text-muted-foreground">Última actualización: 9 de febrero de 2026</p>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">1. Aceptación de los Términos</h2>
                    <p>Al acceder y utilizar este sitio web, usted acepta cumplir y estar sujeto a los siguientes términos y condiciones de uso.</p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">2. Servicios</h2>
                    <p>Guelaguetza ofrece servicios de marketing, eventos y promociones. Los detalles específicos de cada servicio se acordarán mediante contratos individuales.</p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">3. Propiedad Intelectual</h2>
                    <p>Todo el contenido de este sitio, incluyendo logotipos, textos y gráficos, es propiedad de Guelaguetza y está protegido por las leyes de propiedad intelectual.</p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">4. Limitación de Responsabilidad</h2>
                    <p>Guelaguetza no será responsable de ningún daño directo o indirecto derivado del uso de este sitio web.</p>
                </section>

                <Link href="/" className="inline-block text-accent font-bold hover:underline mt-8">
                    ← Volver al inicio
                </Link>
            </div>
        </div>
    )
}
