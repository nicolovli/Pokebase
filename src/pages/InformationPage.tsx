import { ArrowLeft } from '../components/ArrowLeft'
import { ArrowRight } from '../components/ArrowRight'
import { BackButton } from '../components/BackButton'
import { PokeInfo } from '../components/PokeInfo'
import './informationPage.css'

export const InformationPage = () => {
  return (
    <section id="informationPage">
      <section id="homeAndArrow">
        <section id="buttonHomepage">
          <BackButton />
        </section>
        <section id="arrow">
          <ArrowLeft />
          <ArrowRight />
        </section>
      </section>
      <PokeInfo />
    </section>
  )
}
