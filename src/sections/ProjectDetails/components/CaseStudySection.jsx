import styles from "../ProjectDetails.module.css"

function CaseStudySection({ section }) {
  if (!section?.title) return null

  const gallery = section.images?.length > 0 ? (
    <div
      className={`${styles.caseStudyGallery} ${
        section.galleryLayout === "documents"
          ? styles.documentGallery
          : ""
      }`}
    >
      {section.images.map((image) => (
        <figure
          key={image.src}
          className={styles.caseStudySectionFigure}
        >
          {section.galleryLayout === "documents" ? (
            <a
              href={image.src}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.documentLink}
            >
              <img
                src={image.src}
                alt={image.alt || ""}
                loading="lazy"
                decoding="async"
              />
            </a>
          ) : (
            <img
              src={image.src}
              alt={image.alt || ""}
              loading="lazy"
              decoding="async"
            />
          )}

          {image.caption && (
            <figcaption>{image.caption}</figcaption>
          )}
        </figure>
      ))}
    </div>
  ) : null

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

        {section.metrics?.length > 0 && (
          <dl className={styles.caseStudyMetrics}>
            {section.metrics.map((metric) => (
              <div key={metric.label} className={styles.caseStudyMetric}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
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
        section.galleryDisclosure ? (
          <details className={styles.caseStudyDisclosure}>
            <summary>{section.galleryDisclosure}</summary>
            {gallery}
          </details>
        ) : gallery
      )}
      {section.galleryGroups?.length > 0 && (
        <div className={styles.wireframeGroups}>
          {section.galleryGroups.map((group) => (
            <details
              key={group.id}
              className={styles.caseStudyDisclosure}
            >
              <summary>{group.title}</summary>

              <div className={styles.wireframeGallery}>
                {group.images.map((image) => (
                  <figure
                    key={image.src}
                    className={styles.caseStudySectionFigure}
                  >
                    <a
                      href={image.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.documentLink}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </details>
          ))}
        </div>
      )}

    </section>
  )
}

export default CaseStudySection
