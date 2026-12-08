import { copyFileSync, existsSync } from 'node:fs';

const files = [
  ['backend/.env.template', 'backend/.env'],
  ['frontend/.env.template', 'frontend/.env'],
];

for (const [from, to] of files) {
  if (existsSync(to)) {
    console.log(`skip: ${to} already exists`);
  } else {
    copyFileSync(from, to);
    console.log(`created: ${to}`);
  }
}
