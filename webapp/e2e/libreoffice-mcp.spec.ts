import { expect, test } from '@playwright/test'

const BACKEND = 'http://127.0.0.1:10981'

test.describe('LibreOffice MCP dashboard', () => {
  test('dashboard loads with health banner and stats', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
    // The page shows Loading... until the local AI search has finished.
    const main = page.getByRole('main')
    await expect(main.getByText(/^LibreOffice MCP/)).toBeVisible({
      timeout: 30_000,
    })
    await expect(main.getByText('Running', { exact: true })).toBeVisible()
    await expect(main.getByText('Jobs', { exact: true })).toBeVisible()
  })

  test('sidebar navigates all primary routes', async ({ page }) => {
    await page.goto('/')
    // title: the top bar. heading: the page's own <h1>, where it has one.
    const routes: Array<{ link: string; title: string; heading?: string }> = [
      {
        link: 'Simple Actions',
        title: 'Simple Actions',
        heading: 'Simple Actions',
      },
      { link: 'Workflows', title: 'Workflows', heading: 'Workflows' },
      { link: 'Convert', title: 'Convert' },
      { link: 'Templates', title: 'Templates' },
      { link: 'Batch Pack', title: 'Batch Pack' },
      { link: 'Output', title: 'Output' },
      { link: 'Upload', title: 'Upload', heading: 'Upload' },
      { link: 'Jobs', title: 'Jobs' },
      { link: 'Apps Hub', title: 'Apps Hub', heading: 'Fleet Apps Hub' },
      { link: 'Chat', title: 'Chat', heading: 'Chat' },
      { link: 'Tests', title: 'Tests', heading: 'Tests' },
      { link: 'Tools', title: 'Tools Hub' },
      { link: 'Settings', title: 'Settings', heading: 'Settings' },
      { link: 'Skills', title: 'Skills', heading: 'Skills' },
      { link: 'Logs', title: 'Logs', heading: 'Logs' },
      { link: 'API Docs', title: 'API Docs', heading: 'API Docs' },
      { link: 'Status', title: 'Status' },
      { link: 'Help', title: 'Help' },
    ]
    for (const { link, title, heading } of routes) {
      await page.getByRole('link', { name: link, exact: true }).click()
      await expect(
        page
          .getByRole('banner')
          .getByRole('heading', { name: title, exact: true }),
      ).toBeVisible()
      if (heading) {
        await expect(
          page
            .getByRole('main')
            .getByRole('heading', { name: heading, exact: true }),
        ).toBeVisible({ timeout: 20_000 })
      }
    }
  })

  test('convert page has queue form', async ({ page }) => {
    await page.goto('/convert')
    await expect(page.getByPlaceholder(/fleet-pulse/)).toBeVisible()
    await expect(
      page.getByRole('button', { name: /Queue convert job/i }),
    ).toBeVisible()
  })

  test('templates gallery lists fleet templates', async ({ page }) => {
    await page.goto('/templates')
    await expect(page.getByText('fleet-report.odt')).toBeVisible({
      timeout: 15_000,
    })
    await expect(page.getByText('fleet-board-pack.odt')).toBeVisible()
  })

  test('tools hub shows libreoffice portmanteau', async ({ page }) => {
    await page.goto('/tools')
    await expect(page.getByText('libreoffice', { exact: true })).toBeVisible({
      timeout: 15_000,
    })
    await expect(page.getByText('portmanteau', { exact: true })).toBeVisible()
    await expect(page.getByText('batch_pack', { exact: true })).toBeVisible()
  })

  test('help page shows coworker flows', async ({ page }) => {
    await page.goto('/help')
    await expect(
      page.getByRole('heading', { name: 'LibreOffice MCP' }),
    ).toBeVisible()
    await expect(page.getByText('coworker_weekly_report_pdf')).toBeVisible()
  })
})

test.describe('LibreOffice MCP REST API', () => {
  test('GET /health', async ({ request }) => {
    const resp = await request.get(`${BACKEND}/health`)
    expect(resp.ok()).toBeTruthy()
    const data = await resp.json()
    expect(data.status).toBe('healthy')
    expect(data.ports.backend).toBe(10981)
  })

  test('GET /api/tools', async ({ request }) => {
    const resp = await request.get(`${BACKEND}/api/tools`)
    expect(resp.ok()).toBeTruthy()
    const data = await resp.json()
    expect(data.tools[0].name).toBe('libreoffice')
  })

  test('GET /api/capabilities', async ({ request }) => {
    const resp = await request.get(`${BACKEND}/api/capabilities`)
    expect(resp.ok()).toBeTruthy()
    const data = await resp.json()
    expect(data.features.fleet_apps_hub).toBe(true)
    expect(data.features.simple_actions).toBe(true)
    expect(data.features.webapp_tests).toBe(true)
  })

  test('GET /api/actions catalog', async ({ request }) => {
    const resp = await request.get(`${BACKEND}/api/actions`)
    expect(resp.ok()).toBeTruthy()
    const data = await resp.json()
    expect(data.success).toBe(true)
    expect(data.simple_actions.length).toBeGreaterThan(0)
  })

  test('POST /api/agentic plan', async ({ request }) => {
    const resp = await request.post(`${BACKEND}/api/agentic`, {
      data: { goal: 'check soffice status', execute: false },
    })
    expect(resp.ok()).toBeTruthy()
    const data = await resp.json()
    expect(data.success).toBe(true)
    expect(data.steps.length).toBeGreaterThan(0)
  })
})
