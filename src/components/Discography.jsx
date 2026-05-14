import './Discography.css'

const albums = [
  { title: 'Fever (Mixtape)', year: '2019' },
  { title: 'Suga (EP)', year: '2020' },
  { title: 'Savage (feat. Beyoncé)', year: '2020' },
  { title: 'WAP (feat. Cardi B)', year: '2020' },
  { title: 'Good News (Album)', year: '2020' },
  { title: 'Traumazine (Album)', year: '2022' },
  { title: 'Megan (Album)', year: '2024' },
]

export default function Discography() {
  return (
    <section className="section">
      <h2>Discography Highlights</h2>
      <ul className="discography">
        {albums.map((item) => (
          <li key={item.title}>
            <span>{item.title}</span>
            <span className="year">{item.year}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
