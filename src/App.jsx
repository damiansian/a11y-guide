import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import PlaceholderPage from './components/PlaceholderPage'
import { topicGroups } from './data/topics'

// Import Readable criterion pages
import LanguageOfPage from './pages/understandable/LanguageOfPage'
import LanguageOfParts from './pages/understandable/LanguageOfParts'

// Import Predictable criterion pages
import OnFocus from './pages/understandable/OnFocus'
import OnInput from './pages/understandable/OnInput'
import ConsistentNavigation from './pages/understandable/ConsistentNavigation'
import ConsistentIdentification from './pages/understandable/ConsistentIdentification'
import ConsistentHelp from './pages/understandable/ConsistentHelp'

// Import Input Assistance criterion pages
import ErrorIdentification from './pages/understandable/ErrorIdentification'
import LabelsOrInstructions from './pages/understandable/LabelsOrInstructions'
import ErrorSuggestion from './pages/understandable/ErrorSuggestion'
import ErrorPrevention from './pages/understandable/ErrorPrevention'
import RedundantEntry from './pages/understandable/RedundantEntry'
import AccessibleAuthentication from './pages/understandable/AccessibleAuthentication'

// Generate route entries from the data
const criterionRoutes = topicGroups.flatMap((group) =>
  group.items.map((item) => ({
    path: item.path,
    criterion: item.criterion,
  }))
)

// Map specific criterion to their component
const componentMap = {
  // Readable (3.1)
  '3.1.1': LanguageOfPage,
  '3.1.2': LanguageOfParts,
  // Predictable (3.2)
  '3.2.1': OnFocus,
  '3.2.2': OnInput,
  '3.2.3': ConsistentNavigation,
  '3.2.4': ConsistentIdentification,
  '3.2.6': ConsistentHelp,
  // Input Assistance (3.3)
  '3.3.1': ErrorIdentification,
  '3.3.2': LabelsOrInstructions,
  '3.3.3': ErrorSuggestion,
  '3.3.4': ErrorPrevention,
  '3.3.7': RedundantEntry,
  '3.3.8': AccessibleAuthentication,
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />

        {criterionRoutes.map(({ path, criterion }) => {
          const Component = componentMap[criterion] || PlaceholderPage
          return (
            <Route
              key={path}
              path={path}
              element={<Component criterion={criterion} />}
            />
          )
        })}

        {/* 404 */}
        <Route
          path="*"
          element={
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Page Not Found</h1>
              <p style={{ color: 'var(--color-text-muted)' }}>
                The page you're looking for doesn't exist.
              </p>
            </div>
          }
        />
      </Route>
    </Routes>
  )
}
