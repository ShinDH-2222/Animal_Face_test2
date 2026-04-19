const express = require('express');
const path = require('path');

const app = express();
app.use(express.json({ limit: '10mb' }));

// 정적 파일 서빙
app.use(express.static(path.join(__dirname)));

// 루트 → HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Animal Face Test.html'));
});

// 클라이언트에게 서버 키 존재 여부 알림 (API 키 입력 화면 스킵용)
app.get('/api/config', (req, res) => {
  res.json({ hasServerKey: !!process.env.ANTHROPIC_API_KEY });
});

// Anthropic API 프록시
app.post('/api/analyze', async (req, res) => {
  // 서버 환경변수 우선, 없으면 클라이언트 헤더 사용
  const apiKey = process.env.ANTHROPIC_API_KEY || req.headers['x-api-key'];
  if (!apiKey) return res.status(400).json({ error: 'API 키가 없습니다.' });

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-opus-4-6',
        max_tokens: 512,
        messages: req.body.messages,
      }),
    });

    const data = await response.json();
    if (!response.ok) return res.status(response.status).json(data);

    const text = data.content?.[0]?.text ?? '';
    res.json({ text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n동물상 테스트 앱 실행 중!`);
  console.log(`브라우저에서 열기: http://localhost:${PORT}`);
  if (process.env.ANTHROPIC_API_KEY) {
    console.log(`API 키: 환경변수에서 로드됨`);
  } else {
    console.log(`API 키: 사용자 입력 방식 (앱 첫 실행 시 입력)`);
  }
  console.log('');
});
