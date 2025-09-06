#!/usr/bin/env node

const http = require('http');

// Test cases for all RAISEC traits
const testCases = [
  { trait: 'R', question: 'Should I become an engineer or a mechanic?' },
  { trait: 'A', question: 'What creative careers should I consider?' },
  { trait: 'I', question: 'Is research or data science a good field for me?' },
  { trait: 'S', question: 'Should I be a teacher or social worker?' },
  { trait: 'E', question: 'What business opportunities should I explore?' },
  { trait: 'C', question: 'Is accounting or administration right for me?' }
];

async function testAPI(testData, index) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify(testData);
    
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/career-guidance',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          console.log(`\n=== Test ${index + 1}: ${testData.trait} Trait ===`);
          console.log(`Question: ${testData.question}`);
          console.log(`Status: ${res.statusCode}`);
          if (response.response) {
            console.log(`Response: ${response.response.substring(0, 200)}...`);
          } else {
            console.log(`Response:`, response);
          }
          resolve(response);
        } catch (e) {
          console.log(`\n=== Test ${index + 1}: ${testData.trait} Trait (Parse Error) ===`);
          console.log(`Status: ${res.statusCode}`);
          console.log(`Raw response: ${data}`);
          resolve({ error: 'Parse error', raw: data });
        }
      });
    });

    req.on('error', (e) => {
      console.error(`Test ${index + 1} failed: ${e.message}`);
      reject(e);
    });

    req.write(postData);
    req.end();
  });
}

async function runTests() {
  console.log('🚀 Testing RAISEC Career API');
  console.log('================================');
  
  // Test health endpoint first
  try {
    await new Promise((resolve, reject) => {
      const req = http.get('http://localhost:3000/api/health', (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          console.log(`Health check: ${res.statusCode === 200 ? '✅ PASS' : '❌ FAIL'}`);
          resolve();
        });
      }).on('error', reject);
    });
  } catch (e) {
    console.log('❌ Health check failed - server may not be running');
    return;
  }

  // Run all test cases
  for (let i = 0; i < testCases.length; i++) {
    try {
      await testAPI(testCases[i], i);
      await new Promise(resolve => setTimeout(resolve, 500)); // Small delay between requests
    } catch (e) {
      console.error(`Test ${i + 1} failed:`, e.message);
    }
  }
  
  console.log('\n🏁 Testing completed!');
}

runTests().catch(console.error);
