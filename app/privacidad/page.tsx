import Link from "next/link"

export default function PrivacidadPage() {
    return (
        <div className="min-h-screen bg-background py-20 px-6">
            <div className="max-w-4xl mx-auto space-y-8">
                <h1 className="text-4xl font-bold text-primary">Aviso de Privacidad</h1>
                <p className="text-muted-foreground">Última actualización: 11 de diciembre de 2026</p>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">1. Recopilación de Información</h2>
                    <p>Recopilamos información que usted nos proporciona voluntariamente a través de nuestros formularios de contacto, incluyendo nombre, correo electrónico y número de teléfono.</p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">1.1 Test gratuito y chat de la página</h2>
                    <p>Si contesta el test gratuito, guardamos la fecha, sus respuestas, su calificación, las recomendaciones que le mostramos y los datos de contacto que nos da (nombre, nombre de su negocio y WhatsApp). Los usamos solo para preparar y enviarle una propuesta para su negocio. El chat de la página no guarda sus mensajes; si decide seguir la conversación por WhatsApp, esta continúa en esa aplicación.</p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">2. Uso de la Información</h2>
                    <p>La información recopilada se utiliza exclusivamente para responder a sus consultas, mejorar nuestros servicios y enviarle información relevante sobre su interés comercial.</p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">3. Protección de Datos</h2>
                    <p>Implementamos medidas de seguridad para proteger su información personal contra el acceso no autorizado o la divulgación.</p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">4. Derechos ARCO</h2>
                    <p>Usted tiene derecho a Acceder, Rectificar, Cancelar u Oponerse al tratamiento de sus datos personales contactándonos a través de info@guelaguetzaonline.com.</p>
                </section>

                <Link href="/" className="inline-block text-accent font-bold hover:underline mt-8">
                    ← Volver al inicio
                </Link>
            </div>
        </div>
    )
}
