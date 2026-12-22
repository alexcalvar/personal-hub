import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Desmonta lo renderizado para que cada test empiece con un DOM vacío
afterEach(cleanup)
