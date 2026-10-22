import { ChevronRight } from 'lucide-react'

export default function ServicePageHeader({
  section,
  kicker,
  title,
  description,
  total,
  totalLabel,
  action,
  narrow = false,
  icon: Icon,
  children,
}) {
  return (
    <header className={`service-page-header${narrow ? ' is-narrow' : ''}`}>
      <div className="service-page-header-inner">
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Beranda</a>
          <ChevronRight size={13} aria-hidden="true" />
          <span>{section}</span>
        </nav>

        <div className="service-page-heading">
          <div className="service-page-heading-main">
            {kicker ? (
              <p className="service-page-kicker">
                {Icon ? <Icon size={14} strokeWidth={2} aria-hidden="true" /> : null}
                <span>{kicker}</span>
              </p>
            ) : null}
            <div className="service-page-title">
              <h1>{title}</h1>
              {total !== undefined ? (
                <span className="service-page-total">
                  {total ?? '-'} {totalLabel}
                </span>
              ) : null}
            </div>
            {description ? <p>{description}</p> : null}
            {children ? <div className="service-page-extra">{children}</div> : null}
          </div>
          {action ? <div className="service-page-action">{action}</div> : null}
        </div>
      </div>
    </header>
  )
}
