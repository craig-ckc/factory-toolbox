import registry from '../../registry.md?raw'
import { markdown } from '../lib/raw-markdown'

export const GET = () => markdown(registry)
