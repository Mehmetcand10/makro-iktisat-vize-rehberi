import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import ExamSolution from './components/ExamSolution.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ExamSolution', ExamSolution)
  },
} satisfies Theme
