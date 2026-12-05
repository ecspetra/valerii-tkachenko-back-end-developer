/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	agentRules: false,
	experimental: {
		agentUpgrade: false,
	},
	turbopack: {
		root: __dirname,
	},
}

module.exports = nextConfig
