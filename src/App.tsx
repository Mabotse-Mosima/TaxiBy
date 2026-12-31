import { NavProvider, useNav, type Screen } from '@/src/app/navigation'
import { TaxiByProvider, useTaxiBy } from '@/src/store/TaxiByContext'
import { ApplyScreen } from '@/src/screens/ApplyScreen'
import { ChooseTaxiScreen } from '@/src/screens/ChooseTaxiScreen'
import { DestinationSearchScreen } from '@/src/screens/DestinationSearchScreen'
import { FindingRideScreen } from '@/src/screens/FindingRideScreen'
import { FlexScreen } from '@/src/screens/FlexScreen'
import { HomeScreen } from '@/src/screens/HomeScreen'
import { LoginScreen } from '@/src/screens/LoginScreen'
import { LongHaulBookingScreen } from '@/src/screens/LongHaulBookingScreen'
import { LongHaulScreen } from '@/src/screens/LongHaulScreen'
import { OtpScreen } from '@/src/screens/OtpScreen'
import { PartyScreen } from '@/src/screens/PartyScreen'
import { PlacePickerScreen } from '@/src/screens/PlacePickerScreen'
import { ProfileScreen } from '@/src/screens/ProfileScreen'
import { RankScreen } from '@/src/screens/RankScreen'
import { RegisterScreen } from '@/src/screens/RegisterScreen'
import { RideDoneScreen } from '@/src/screens/RideDoneScreen'
import { RideScreen } from '@/src/screens/RideScreen'
import { SeatRequestScreen } from '@/src/screens/SeatRequestScreen'
import { SeatWaitingScreen } from '@/src/screens/SeatWaitingScreen'
import { SplashScreen } from '@/src/screens/SplashScreen'
import { TicketScreen } from '@/src/screens/TicketScreen'
import { TownRideScreen } from '@/src/screens/TownRideScreen'
import { TripsScreen } from '@/src/screens/TripsScreen'

function CurrentScreen({ screen }: { screen: Screen }) {
  switch (screen.name) {
    case 'splash':
      return <SplashScreen />
    case 'login':
      return <LoginScreen />
    case 'otp':
      return <OtpScreen phone={screen.phone} signUp={screen.signUp} />
    case 'register':
      return (
        <RegisterScreen
          phone={screen.phone}
          phoneVerified={screen.phoneVerified}
          initialName={screen.initialName}
          initialHomeArea={screen.initialHomeArea}
          startAt={screen.startAt}
        />
      )
    case 'home':
      return <HomeScreen />
    case 'search':
      return <DestinationSearchScreen />
    case 'rank':
      return <RankScreen rankId={screen.rankId} />
    case 'chooseTaxi':
      return (
        <ChooseTaxiScreen
          rankId={screen.rankId}
          destinationId={screen.destinationId}
        />
      )
    case 'seatRequest':
      return <SeatRequestScreen departureId={screen.departureId} />
    case 'seatWaiting':
      return <SeatWaitingScreen tripId={screen.tripId} />
    case 'ticket':
      return <TicketScreen tripId={screen.tripId} />
    case 'longHaul':
      return <LongHaulScreen destinationId={screen.destinationId} day={screen.day} />
    case 'longHaulBooking':
      return <LongHaulBookingScreen departureId={screen.departureId} />
    case 'townRide':
      return <TownRideScreen />
    case 'placePicker':
      return <PlacePickerScreen field={screen.field} />
    case 'finding':
      return <FindingRideScreen />
    case 'ride':
      return <RideScreen />
    case 'rideDone':
      return <RideDoneScreen />
    case 'flex':
      return <FlexScreen />
    case 'party':
      return <PartyScreen />
    case 'trips':
      return <TripsScreen />
    case 'profile':
      return <ProfileScreen />
    case 'apply':
      return <ApplyScreen />
    default:
      return null
  }
}

function AppRouter() {
  const { current, key } = useNav()
  const { toastMessage } = useTaxiBy()

  return (
    <>
      <div className="screen-host" key={key}>
        <CurrentScreen screen={current} />
      </div>
      {toastMessage ? (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      ) : null}
    </>
  )
}

export default function App() {
  return (
    <div className="stage">
      <div className="device">
        <TaxiByProvider>
          <NavProvider>
            <AppRouter />
          </NavProvider>
        </TaxiByProvider>
      </div>
    </div>
  )
}
