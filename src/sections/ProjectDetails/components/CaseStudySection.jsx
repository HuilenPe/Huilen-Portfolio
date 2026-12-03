import styles from "../ProjectDetails.module.css"

function CaseStudySection({ section }) {
  if (!section?.title) return null

  return (
    <section className={styles.caseStudySection}>
      <div className={styles.caseStudySectionContent}>
        {section.eyebrow && (
          <span className={styles.processEyebrow}>
            {section.eyebrow}
          </span>
        )}

        <h3>{section.title}</h3>

        {section.description && (
          <p>{section.description}</p>
        )}

        {section.items?.length > 0 && (
          <ul className={styles.caseStudySectionItems}>
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        {section.technologies?.length > 0 && (
          <div className={styles.techList}>
            {section.technologies.map((technology) => (
              <span
                key={technology}
                className={styles.techItem}
              >
                {technology}
              </span>
            ))}
          </div>
        )}
      </div>

      {section.image && (
        <figure className={styles.caseStudySectionFigure}>
          <img
            src={section.image}
            alt={section.alt || ""}
            loading="lazy"
            decoding="async"
          />

          {section.caption && (
            <figcaption>{section.caption}</figcaption>
          )}
        </figure>
      )}

      {section.images?.length > 0 && (
        <div className={styles.caseStudyGallery}>
          {section.images.map((image) => (
            <figure
              key={image.src}
              className={styles.caseStudySectionFigure}
            >
              <img
                src={image.src}
                alt={image.alt || ""}
                loading="lazy"
                decoding="async"
              />

              {image.caption && (
                <figcaption>{image.caption}</figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </section>
  )
}

export default CaseStudySection
