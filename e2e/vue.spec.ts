import { expect, test } from '@playwright/test'

test('hero demo toggles selection bounds without navigating', async ({ page }) => {
  await page.goto('./')
  const hero = page.locator('#lionscope')
  await expect(hero.getByRole('heading', { level: 1 })).toContainText('Press stuff.')
  await expect(hero.getByRole('img', { name: 'Illustrative survey app screen' })).toBeVisible()
  const toggle = hero.getByRole('button', { name: 'Show layout bounds' })
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await expect(hero).toHaveClass(/visible/)
  await toggle.click()
  await expect(hero).not.toHaveClass(/visible/)
  await expect(page).toHaveURL(/\/$/)
})

test('map markers select observations and layers filter the visible points', async ({ page }) => {
  await page.goto('./#geopalm')
  const map = page.getByRole('group', { name: 'Sample survey points' })
  await expect(map.getByRole('button')).toHaveCount(5)
  const pest = map.getByRole('button', { name: 'Pest observation, Block B07' })
  await pest.click()
  await expect(pest).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('heading', { name: 'Pest observation' })).toBeVisible()
  const fire = page
    .getByRole('group', { name: 'Map layers' })
    .getByRole('button', { name: 'Fire hotspot' })
  await fire.click()
  await expect(fire).toHaveAttribute('aria-pressed', 'true')
  await expect(map.getByRole('button')).toHaveCount(1)
  await expect(page.getByRole('heading', { name: 'Hotspot to validate' })).toBeVisible()
  await page.getByRole('button', { name: 'All points' }).click()
  await expect(map.getByRole('button')).toHaveCount(5)
  await expect(page.getByText(/No real coordinates or live alerts/)).toBeVisible()
})

test('Lion Parcel and Inspire each get a featured card', async ({ page }) => {
  await page.goto('./#work')
  const lion = page.locator('#lion-parcel')
  const inspire = page.locator('#inspire')
  await expect(lion.getByRole('heading', { name: 'Lion Parcel' })).toBeVisible()
  await expect(lion.getByText(/Trucking: built/)).toBeVisible()
  await expect(inspire.getByRole('heading', { name: 'Inspire (ESS App)' })).toBeVisible()
  await expect(inspire.getByRole('link', { name: 'View Inspire on Google Play' })).toHaveAttribute(
    'href',
    /com\.palmco\.inspire/,
  )
})

test('old routes still open matching sections', async ({ page }) => {
  for (const [path, anchor] of [
    ['projects/', 'work'],
    ['projects/#project-9', 'geopalm'],
    ['projects/#project-3', 'lion-parcel'],
    ['projects/#project-1', 'inspire'],
    ['experience/', 'experience'],
    ['contact/', 'contact'],
  ]) {
    await page.goto('./' + path)
    await expect(page).toHaveURL(new RegExp('/#' + anchor + '$'))
    await expect(page.locator('#' + anchor)).toBeInViewport()
  }
})

test('reduced motion and responsive width are respected', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await expect(page.locator('.sticker svg')).toHaveCSS('animation-name', 'none')
  await expect(page.locator('.hero-demo')).toHaveCSS('animation-name', 'none')
  await expect(page.locator('.stage-dot').first()).toHaveCSS('transition-property', 'none')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await expect(page.getByRole('img', { name: /portrait/i })).toHaveCount(0)
})

test('nav stays in one page with direct contact links', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await page.getByRole('link', { name: 'Featured work' }).click()
  await expect(page).toHaveURL(/\/#work$/)
  await expect(page.getByRole('heading', { name: 'Built for everyday work.' })).toBeInViewport()
  await page.getByRole('link', { name: 'Get in touch' }).click()
  await expect(page).toHaveURL(/\/#contact$/)
  await expect(page.getByRole('link', { name: 'Email', exact: true })).toHaveAttribute(
    'href',
    /^mailto:/,
  )
  await expect(page.locator('#contact form')).toHaveCount(0)
})

test('Lion Parcel tracking updates when a sample stage is selected', async ({ page }) => {
  await page.goto('./#lion-parcel')
  const lab = page.getByRole('region', { name: 'Track a parcel' })
  const delivered = lab.getByRole('button', { name: 'Delivered' })
  await delivered.click()
  await expect(delivered).toHaveAttribute('aria-pressed', 'true')
  await expect(lab.getByText(/This shipment is complete/)).toBeVisible()
  await lab.getByRole('button', { name: 'At the hub' }).click()
  await expect(delivered).toHaveAttribute('aria-pressed', 'false')
  await expect(lab.getByText('Sorting hub')).toBeVisible()
})

test('Inspire changes fields and previews without submitting data', async ({ page }) => {
  await page.goto('./#inspire')
  const lab = page.getByRole('region', { name: 'Try a monitoring form' })
  await lab.getByRole('button', { name: 'Equipment check' }).click()
  const submit = lab.getByRole('button', { name: 'Preview record' })
  await expect(submit).toBeDisabled()
  await lab.getByLabel('Choose equipment condition').selectOption('Needs maintenance')
  await submit.click()
  await expect(lab.getByText(/Nothing submitted/)).toBeVisible()
  await expect(lab.locator('.lab-output')).toContainText('Needs maintenance')
  await lab.getByRole('button', { name: 'Site check' }).click()
  await expect(lab.getByLabel('Choose site condition')).toBeVisible()
  await expect(submit).toBeDisabled()
})

test('brand spelling and all four experience entries are visible from Experience', async ({
  page,
}) => {
  await page.goto('./')
  await expect(page).toHaveTitle(/^Risyadulalim/)
  await expect(page.getByRole('link', { name: 'Risyadulalim.' })).toBeVisible()
  await page.getByRole('link', { name: 'Experience', exact: true }).click()
  await expect(page).toHaveURL(/#experience$/)
  const roles = page.getByRole('region', { name: 'Work experience.' }).locator('.career-item')
  await expect(roles).toHaveCount(4)
  await expect(roles.filter({ hasText: 'Dec 2024 – Jan 2026' })).toHaveCount(1)
  const geo = roles.filter({ hasText: 'May 2026 – Aug 2026' })
  await geo.locator('.career-toggle').click()
  await expect(geo.getByRole('heading', { name: 'GeoPalm Mobile' })).toBeVisible()
  await expect(geo.getByText(/road-report verification/)).toBeVisible()
  await expect(geo.getByRole('heading', { name: 'Backend and spatial data' })).toBeVisible()
  await expect(geo.getByText('PostGIS', { exact: true })).toBeVisible()
  await roles.filter({ hasText: 'PT Enigma Cipta Humanika' }).locator('.career-toggle').click()
  await expect(
    page.getByRole('heading', { name: 'Android engineering at Lion Parcel via Enigma' }),
  ).toBeVisible()
})

test('motion is triggered in the viewport and responds to demo changes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('./')
  await expect(page.locator('.hero-demo')).toHaveCSS('animation-name', 'hero-arrival')
  const map = page.locator('#geopalm')
  await map.scrollIntoViewIfNeeded()
  await expect(map).toHaveClass(/revealed/)
  await expect(map).toHaveCSS('animation-name', 'settle-in')
  await map.getByRole('button', { name: 'Pest observation, Block B07' }).click()
  await expect(map.locator('.motion-feedback')).toHaveCSS('animation-name', 'feedback-in')
  const parcel = page.locator('#lion-parcel')
  await parcel.getByRole('button', { name: 'Delivered' }).click()
  await expect(parcel.locator('.parcel-track')).toHaveCSS('--route-progress', '1')
  await expect(parcel.locator('.motion-feedback')).toHaveCSS('animation-name', 'feedback-in')
})

test('Experience draws the timeline and animates real height on open and close', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('./#experience')
  const list = page.locator('.career-list')
  const role = list.locator('.career-row').first()
  await expect(list).toHaveClass(/revealed/)
  await expect
    .poll(() => list.evaluate((el) => getComputedStyle(el, '::before').animationName))
    .toBe('career-trace')
  await expect(role).toHaveCSS('animation-name', 'career-arrival')

  const toggle = role.locator('.career-toggle')
  const panel = role.locator('.career-panel')
  await expect(panel).toHaveAttribute('inert', '')
  const sampleMotion = (el: HTMLElement) =>
    new Promise<{ property: string; from: number; to: number }>((resolve, reject) => {
      const from = el.getBoundingClientRect().height
      const timeout = window.setTimeout(() => reject(new Error('No height transition')), 2000)
      el.addEventListener('transitionend', (e) => {
        if (e.propertyName !== 'grid-template-rows') return
        clearTimeout(timeout)
        resolve({ property: e.propertyName, from, to: el.getBoundingClientRect().height })
      })
      requestAnimationFrame(() => {
        requestAnimationFrame(() => el.parentElement?.querySelector('button')?.click())
      })
    })
  const opened = await panel.evaluate(sampleMotion)
  expect(opened.from).toBe(0)
  expect(opened.to).toBeGreaterThan(100)
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  const closed = await panel.evaluate(sampleMotion)
  expect(closed.from).toBeCloseTo(opened.to, 2)
  expect(closed.to).toBe(0)
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(panel).toHaveAttribute('inert', '')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(panel).toHaveCSS('transition-property', 'none')
  await expect(role).toHaveCSS('animation-name', 'none')
  await expect
    .poll(() => list.evaluate((el) => getComputedStyle(el, '::before').animationName))
    .toBe('none')
  await toggle.press('Enter')
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await expect(panel).not.toHaveAttribute('inert')
})

test('the original page colors stay separate from each project palette', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-preview-palette', 'carbon-mono'))
  await page.goto('./?palette=contact-sheet#experience')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(233, 227, 255)')
  await expect(page.locator('.hero-demo')).toHaveCSS('background-color', 'rgb(19, 22, 27)')
  await expect(page.locator('#lion-parcel .highlight-art')).toHaveCSS(
    'background-color',
    'rgb(188, 32, 50)',
  )
  await expect(page.locator('#inspire .mini-lab')).toHaveCSS(
    'background-color',
    'rgb(234, 245, 235)',
  )
  await expect(page.locator('#geopalm')).toHaveCSS('background-color', 'rgb(217, 232, 204)')
  await expect(page.locator('.career-item').first()).toHaveCSS(
    'background-color',
    'rgb(250, 247, 255)',
  )
  await expect(page.getByRole('group', { name: 'Color palettes' })).toHaveCount(0)
  await expect(page.locator('#experience')).toBeInViewport()
})
