import './cardPlaceHolder.css'

export const CardPlaceholder = () => {
  return (
    <article className="poke-card placeholder">
      <header className="poke-card__header">
        <span className="placeholder-type-buttons shimmer" />
        <span className="placeholder-id shimmer" />
      </header>

      <section className="poke-card__body">
        <span className="placeholder-name shimmer" />
      </section>

      <section className="poke-card__bottom">
        <span className="placeholder-btn shimmer" />
        <span className="placeholder-image shimmer" />
      </section>
    </article>
  )
}
