import PresentationController from './components/PresentationController'
import { slides } from './slides'

export default function App() {
  return <PresentationController slides={slides} />
}
