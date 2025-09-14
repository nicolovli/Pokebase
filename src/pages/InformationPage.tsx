import { ArrowLeft } from '../components/ArrowLeft'
import { ArrowRight } from '../components/ArrowRight'
import { PokeInfo } from '../components/PokeInfo'
import './informationPage.css'

export const InformationPage = () => {
  return (
    <div id="informationPage">
      <section id="homeAndArrow">
        <section id="buttonHomepage">
          <div className="shell shell--pill">Home</div>
        </section>
        <section id="arrow">
          <ArrowLeft />
          <ArrowRight />
        </section>
      </section>
      <PokeInfo />
    </div>
  )
}
