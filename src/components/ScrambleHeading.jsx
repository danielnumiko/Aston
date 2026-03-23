import { motion } from 'framer-motion'

// Usage — simple string:
//   <ScrambleHeading style={...}>Some heading text</ScrambleHeading>
//
// Usage — multi-colour with line break:
//   <ScrambleHeading style={...} segments={[
//     { text: 'First line,', color: 'var(--type-heading)' },
//     { text: 'Second line.', color: 'var(--teaser-meta)', newline: true },
//   ]} />

export default function ScrambleHeading({ children, style, segments }) {
  // Build a flat token list: { type: 'word', word, color } | { type: 'newline' }
  const tokens = []

  if (segments) {
    segments.forEach(({ text, color, newline }) => {
      if (newline) tokens.push({ type: 'newline' })
      text.trim().split(' ').forEach(word => tokens.push({ type: 'word', word, color }))
    })
  } else {
    const text = typeof children === 'string' ? children.trim() : ''
    text.split(' ').forEach(word => tokens.push({ type: 'word', word }))
  }

  let wordIndex = 0

  return (
    <h2 style={style}>
      {tokens.map((token, i) => {
        if (token.type === 'newline') return <br key={`br-${i}`} />
        const idx = wordIndex++
        const addSpace = i < tokens.length - 1 && tokens[i + 1]?.type === 'word'
        return (
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
            style={{ display: 'inline-block', color: token.color }}
          >
            {token.word}{addSpace ? '\u00a0' : ''}
          </motion.span>
        )
      })}
    </h2>
  )
}
