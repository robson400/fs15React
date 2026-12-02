const SectionDefault = ({ style,children }) => {
  return (
    <section className={style}>
        <div className="container">
            {children}
        </div>
    </section>
  )
}

export default SectionDefault