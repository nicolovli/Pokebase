import { ArrowLeft, ArrowRight, BackButton } from '../../components/Buttons'
import { Header } from '../../components/Header'
import { PokeInfo } from '../../components/InfoCard'
import './informationPage.css'

export const InformationPage = () => {
  return (
    <section id="informationPage">
      <Header />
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
