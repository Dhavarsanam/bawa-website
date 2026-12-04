// Sample measurements in inches — replace with your brand's actual size chart.
const CHARTS = {
  top: [['Size', 'Chest', 'Shoulder'], ['S', '38', '17'], ['M', '40', '17.5'], ['L', '42', '18'], ['XL', '44', '18.5'], ['XXL', '46', '19']],
  waist: [['Size', 'Waist', 'Hip'], ['30', '30', '37'], ['32', '32', '39'], ['34', '34', '41'], ['36', '36', '43'], ['38', '38', '45']],
  shoe: [['UK size', 'Foot length'], ['7', '10.0'], ['8', '10.3'], ['9', '10.6'], ['10', '11.0']],
}

export default function SizeGuide({ sizes }) {
  const [head, ...rows] = CHARTS[sizes.includes('M') ? 'top' : sizes.includes('32') ? 'waist' : 'shoe']
  return (
    <div className="size-guide">
      <table className="table table-sm text-center">
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
      </table>
      <small className="muted">Measurements in inches. Between two sizes? Pick the larger one.</small>
    </div>
  )
}
