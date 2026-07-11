const FeaturedProjectCaseStudyContent = ({ project, actions, reverse = false, hideHeader = false, hideStack = false }) => {
  const { label, title, description, teamNote, aboutLabel, aboutText, badges, keyFeatures, role, stack, stackDetails, stackLayout, stackGroups } =
    project;

  return (
    <div
      className={`featured-project-content featured-project-content--case-study order-2 ${
        reverse ? 'lg:order-1' : 'lg:order-2'
      }`}
    >
      {!hideHeader && (
        <>
          {label && <p className="featured-project-label">{label}</p>}

          <h3 className="featured-project-title">{title}</h3>
          <p className="featured-project-subtitle featured-project-subtitle--case-study">
            {description}
          </p>

          {teamNote && <p className="featured-project-team-note">{teamNote}</p>}

          {badges?.length > 0 && (
            <ul className="featured-project-badges" aria-label="Project categories">
              {badges.map((badge) => (
                <li key={badge} className="featured-project-badge">
                  {badge}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {aboutText ? (
        <>
          <div className="featured-project-about-section">
            <p className="featured-project-about-label">
              {aboutLabel || 'About the app'}
            </p>
            <p className="featured-project-about-text">{aboutText}</p>
          </div>

          {!hideStack && (
            stackLayout === 'grouped' && stackGroups?.length > 0 ? (
              <div className="featured-project-built">
                <p className="featured-project-built-heading">Built with</p>
                {stackGroups.map((group) => (
                  <div key={group.label} className="mb-3 last:mb-0">
                    <p className="text-xs font-bold tracking-wide mb-2 text-gray-600 dark:text-gray-400">
                      {group.label}
                    </p>
                    <p className="featured-project-about-text text-sm">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            ) : stackLayout === 'inline' ? null : (
              stack?.length > 0 && (
                <div className="featured-project-built">
                  <p className="featured-project-built-heading">Built with</p>
                  <ul className="featured-project-built-pills" aria-label="Technologies used">
                    {stack.map((item) => (
                      <li key={item} className="featured-project-built-pill">
                        {item}
                      </li>
                    ))}
                  </ul>
                  {stackDetails?.length > 0 && (
                    <details className="featured-project-stack-details">
                      <summary className="featured-project-stack-details-toggle">Stack details</summary>
                      <ul className="featured-project-built-pills featured-project-built-pills--details">
                        {stackDetails.map((item) => (
                          <li key={item} className="featured-project-built-pill featured-project-built-pill--details">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              )
            )
          )}

          {(role?.text || role?.bullets?.length > 0) && (
            <div className="featured-project-role featured-project-role--primary">
              <p className="featured-project-role-label">
                {role.title || 'My Contribution'}
              </p>
              {role.subtitle && (
                <p className="featured-project-role-sublabel">{role.subtitle}</p>
              )}
              {role.text ? (
                <>
                  <p className="featured-project-about-text">{role.text}</p>
                  {stackLayout === 'inline' && stack?.length > 0 && (
                    <p className="featured-project-about-text mt-4">
                      <span className="font-semibold text-gray-700 dark:text-gray-300">Technologies:</span>{' '}
                      {stack.join(' · ')}
                    </p>
                  )}
                </>
              ) : (
                <ul className="featured-project-role-list">
                  {role.bullets.map((item) => (
                    <li key={item} className="featured-project-role-item">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </>
      ) : (
        <>
          {!hideStack && (
            stackLayout === 'grouped' && stackGroups?.length > 0 ? (
              <div className="featured-project-built">
                <p className="featured-project-built-heading">Built with</p>
                {stackGroups.map((group) => (
                  <div key={group.label} className="mb-3 last:mb-0">
                    <p className="text-xs font-bold tracking-wide mb-2 text-gray-600 dark:text-gray-400">
                      {group.label}
                    </p>
                    <p className="featured-project-about-text text-sm">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            ) : stackLayout === 'inline' ? null : (
              stack?.length > 0 && (
                <div className="featured-project-built">
                  <p className="featured-project-built-heading">Built with</p>
                  <ul className="featured-project-built-pills" aria-label="Technologies used">
                    {stack.map((item) => (
                      <li key={item} className="featured-project-built-pill">
                        {item}
                      </li>
                    ))}
                  </ul>
                  {stackDetails?.length > 0 && (
                    <details className="featured-project-stack-details">
                      <summary className="featured-project-stack-details-toggle">Stack details</summary>
                      <ul className="featured-project-built-pills featured-project-built-pills--details">
                        {stackDetails.map((item) => (
                          <li key={item} className="featured-project-built-pill featured-project-built-pill--details">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              )
            )
          )}

          {(role?.text || role?.bullets?.length > 0) && (
            <div className="featured-project-role">
              <p className="featured-project-role-label">
                {role.title || 'My Contribution'}
              </p>
              {role.subtitle && (
                <p className="featured-project-role-sublabel">{role.subtitle}</p>
              )}
              {role.text ? (
                <>
                  <p className="featured-project-about-text">{role.text}</p>
                  {stackLayout === 'inline' && stack?.length > 0 && (
                    <p className="featured-project-about-text mt-4">
                      <span className="font-semibold text-gray-700 dark:text-gray-300">Technologies:</span>{' '}
                      {stack.join(' · ')}
                    </p>
                  )}
                </>
              ) : (
                <ul className="featured-project-role-list">
                  {role.bullets.map((item) => (
                    <li key={item} className="featured-project-role-item">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </>
      )}

      {actions}
    </div>
  );
};

export default FeaturedProjectCaseStudyContent;
