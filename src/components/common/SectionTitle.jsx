function SectionTitle({
    title,
    subtitle,
    align = "center",
}) {
    return (
        <div className={`section-title text-${align} mb-4`}>
            <span className="section-label">
                Scentora
            </span>

            <h2>{title}</h2>

            {subtitle && (
                <p className="text-muted">
                    {subtitle}
                </p>
            )}
        </div>
    );
}

export default SectionTitle;
