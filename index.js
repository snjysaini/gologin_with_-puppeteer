import puppeteer from 'puppeteer-core';

import GoLogin from './src/gologin.js';

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NjE0MGJjZmY5OTlkMWM0MzVmZjg4YTUiLCJ0eXBlIjoiZGV2Iiwiand0aWQiOiI2NjFiZWEyNDBiYTI4NGFhOTFhNDI5YWEifQ.l0nI3uS4_bNGdLLDPuihTa80ybJCuJuT2FNhJXe0d4Y';
const profile_id = 'sdfjsdhfjshd423';

(async () => {
  const GL = new GoLogin({
    token,
    profile_id,
  });

  const { status, wsUrl } = await GL.start().catch((e) => {
    console.trace(e);

    return { status: 'failure' };
  });

  if (status !== 'success') {
    console.log('Invalid status');

    return;
  }

  const browser = await puppeteer.connect({
    browserWSEndpoint: wsUrl.toString(),
    ignoreHTTPSErrors: true,
  });

  const page = await browser.newPage();
  await page.goto('https://myip.link/mini');
  console.log(await page.content());
  await browser.close();
  await GL.stop();
})();
