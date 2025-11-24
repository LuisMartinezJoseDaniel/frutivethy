const AboutSection = () => {
  const features = [
    {
      title: "Tecnología de liofilización avanzada",
      description:
        "Utilizamos tecnología de punta que elimina el agua de los alimentos mediante sublimación, conservando más del 95% de sus nutrientes, sabor y propiedades originales.",
      icon: "🔬",
    },
    {
      title: "Comercio justo con productores locales",
      description:
        "Nos vinculamos directamente con comunidades y agroproductores de todo Oaxaca mediante comercio justo, garantizando ingredientes frescos y sustentables.",
      icon: "🤝",
    },
    {
      title: "Aprovechamiento de excedentes",
      description:
        "Transformamos frutas y verduras que se consideran 'pérdida' o excedentes en alimentos de alta calidad, reduciendo el desperdicio alimentario.",
      icon: "♻️",
    },
    {
      title: "Impulsando mujeres oaxaqueñas",
      description:
        "Früvethy fue fundada por dos hermanas y el 90% de nuestros colaboradores son mujeres, promoviendo la equidad e independencia económica.",
      icon: "💪",
    },
  ];

  return (
    <section id="nosotros" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Somos Früvethy
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
            Productora de Alimentos, Bebidas y Liofilizados del Sur SAPI de CV
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Una empresa oaxaqueña dedicada a crear innovación en alimentos
            liofilizados naturales, apoyando al campo mexicano y preservando los
            auténticos sabores de Oaxaca mediante tecnología de vanguardia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="order-2 md:order-1 flex items-center">
            <img
              src={"/productores.jpg"}
              alt="Productores locales de Oaxaca"
              className="rounded-2xl shadow-lg w-full h-full object-cover"
            />
          </div>
          <div className="order-1 md:order-2 flex flex-col justify-center">
            <h3 className="text-3xl font-bold mb-6 text-foreground">
              Nuestra Historia
            </h3>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              <strong>
                Productora de Alimentos, Bebidas y Liofilizados del Sur SAPI de
                CV
              </strong>
              , una empresa oaxaqueña comprometida con el desarrollo del campo
              mexicano.
            </p>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Trabajamos de la mano con productores locales bajo principios de
              comercio justo, garantizando ingredientes frescos, nutritivos y de
              origen sustentable.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nuestra misión es preservar los auténticos sabores de Oaxaca
              mientras promovemos una alimentación saludable e innovadora.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="flex flex-col justify-center">
            <h3 className="text-3xl font-bold mb-6 text-foreground">
              Proceso de Liofilización
            </h3>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              La <strong>liofilización</strong> es una tecnología avanzada que
              elimina el agua de los alimentos mediante sublimación, conservando
              más del 95% de sus nutrientes originales.
            </p>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Este proceso natural preserva el color, sabor, textura y
              propiedades nutricionales sin necesidad de aditivos ni
              conservadores artificiales.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              El resultado: alimentos 100% naturales, ligeros, crujientes y
              llenos de sabor auténtico.
            </p>
          </div>
          <div className="flex items-center">
            <img
              src={"/proceso.jpg"}
              alt="Proceso de liofilización de alimentos"
              className="rounded-2xl shadow-lg w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-8 text-foreground">
            Nuestra misión
          </h3>
          <p className="text-xl text-center text-muted-foreground leading-relaxed mb-6">
            Ofrecer productos saludables, innovadores y auténticos que preserven
            los sabores de Oaxaca a través de la tecnología de liofilización,
            manteniendo nuestro compromiso con:
          </p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <div className="text-5xl mb-3">🌿</div>
              <p className="font-semibold text-foreground">Salud y nutrición</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3">🇲🇽</div>
              <p className="font-semibold text-foreground">Campo mexicano</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3">🌍</div>
              <p className="font-semibold text-foreground">Sustentabilidad</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
