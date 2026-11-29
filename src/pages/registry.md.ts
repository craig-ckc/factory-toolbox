import registry from '../../registry.md?raw'
import { markdownResponse } from '../lib/catalog'

export const GET = () => markdownResponse(registry)
