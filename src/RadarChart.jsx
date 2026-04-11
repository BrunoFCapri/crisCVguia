export default function RadarChart({ skills, size = 280 }) {
  const numSkills = skills.length
  const angleSlice = (Math.PI * 2) / numSkills
  const radius = size / 2.6
  const levels = 5
  const levelRadius = radius / levels

  // Convertir ángulo y radio a coordenadas cartesianas
  const getCoordinates = (index, value) => {
    const angle = angleSlice * index - Math.PI / 2
    const r = levelRadius * value
    return {
      x: size / 2 + r * Math.cos(angle),
      y: size / 2 + r * Math.sin(angle)
    }
  }

  // Generar puntos del polígono
  const points = skills
    .map((skill, i) => getCoordinates(i, skill.level / 20))
    .map((coord) => `${coord.x},${coord.y}`)
    .join(' ')

  // Círculos concéntricos (grillas)
  const gridCircles = Array.from({ length: levels }, (_, i) => {
    const r = levelRadius * (i + 1)
    return (
      <circle
        key={`grid-${i}`}
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#cf80ff"
        strokeWidth="0.5"
        opacity="0.3"
      />
    )
  })

  // Líneas radiales
  const radialLines = skills.map((_, i) => {
    const endCoord = getCoordinates(i, 5)
    return (
      <line
        key={`radial-${i}`}
        x1={size / 2}
        y1={size / 2}
        x2={endCoord.x}
        y2={endCoord.y}
        stroke="#cf80ff"
        strokeWidth="0.5"
        opacity="0.3"
      />
    )
  })

  // Etiquetas
  const labels = skills.map((skill, i) => {
    const labelCoord = getCoordinates(i, 6.2)
    return (
      <text
        key={`label-${i}`}
        x={labelCoord.x}
        y={labelCoord.y}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#8ad7ff"
        fontSize="10"
        fontWeight="600"
        className="type-item"
      >
        {skill.name}
      </text>
    )
  })

  return (
    <div className="radar-container">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Grillas circulares */}
        {gridCircles}

        {/* Líneas radiales */}
        {radialLines}

        {/* Polígono de datos */}
        <polygon
          points={points}
          fill="#d196ff"
          fillOpacity="0.25"
          stroke="#d196ff"
          strokeWidth="2"
          filter="drop-shadow(0 0 8px #d196ff)"
        />

        {/* Puntos en los vértices */}
        {skills.map((skill, i) => {
          const coord = getCoordinates(i, skill.level / 20)
          return (
            <circle
              key={`point-${i}`}
              cx={coord.x}
              cy={coord.y}
              r="3"
              fill="#d196ff"
              stroke="#fff"
              strokeWidth="1"
              filter="drop-shadow(0 0 4px #8ad7ff)"
            />
          )
        })}

        {/* Etiquetas */}
        {labels}
      </svg>

      {/* Leyenda de niveles */}
      <div className="radar-legend">
        {skills.map((skill) => (
          <div key={skill.name} className="radar-legend-item">
            <span className="radar-legend-label">{skill.name}</span>
            <span className="radar-legend-level">{skill.level}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
