const path = require('path')

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep this sample focused on Refiner. Next.js would otherwise write its own AGENTS.md.
  agentRules: false,
  turbopack: {
    // The sample depends on refiner-js through file:../.., which lives above this app.
    root: path.join(__dirname, '../..'),
  },
}

module.exports = nextConfig
