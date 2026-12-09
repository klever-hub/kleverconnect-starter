import { CodeBlock } from './CodeBlock';
import { InfoTooltip } from '../InfoTooltip';

export const Step5Deploy = () => (
  <div className="tutorial-section">
    <div className="section-intro">
      <h2>Build & Deploy</h2>
      <p>Share your dApp with the world using free hosting services.</p>
    </div>

    <div className="info-box">
      <strong>⏱ Time estimate:</strong> 5-10 minutes for your first deployment
    </div>

    <div className="step-card">
      <h3>
        Build for Production
        <InfoTooltip content="Building for production optimizes your code for speed and size. It removes development tools, minifies code (makes it smaller), and bundles files together. This process transforms your development code into efficient files ready for web hosting." />
      </h3>
      <CodeBlock code={`pnpm build`} language="bash" />
      <p>
        Creates optimized files in <code>dist/</code> folder
        <InfoTooltip content="The 'dist' folder (short for distribution) contains your entire app compressed into static HTML, CSS, and JavaScript files. These files can be uploaded to any web server. The build process typically reduces file sizes by 50-90%." />
      </p>
      <p>
        Preview your build:
        <InfoTooltip content="The preview command runs a local server with your production build. This lets you test the optimized version before deploying. It simulates how your app will behave on a real web server, helping catch any build-related issues." />
      </p>
      <CodeBlock code={`pnpm preview`} language="bash" />
    </div>

    <div className="step-card">
      <h3>
        Deploy to Vercel
        <InfoTooltip content="Vercel is a cloud platform that hosts web applications. It's free for personal projects and provides automatic HTTPS, global CDN (content delivery network), and instant deployments. Vercel created Next.js and specializes in React apps." />
      </h3>
      <ol>
        <li>
          Install Vercel CLI:
          <InfoTooltip content="CLI stands for Command Line Interface. The Vercel CLI lets you deploy from your terminal without using a web browser. The -g flag installs it globally, making the 'vercel' command available everywhere." />
        </li>
      </ol>
      <CodeBlock code={`npm i -g vercel`} language="bash" />
      <ol start={2}>
        <li>
          Deploy with one command:
          <InfoTooltip content="This single command analyzes your project, uploads it to Vercel's servers, and gives you a live URL. First time users will be prompted to login/signup. The CLI automatically detects that this is a Vite project and configures everything correctly." />
        </li>
      </ol>
      <CodeBlock code={`vercel`} language="bash" />
      <p>Follow the prompts and your app will be live in seconds!</p>
    </div>

    <div className="step-card">
      <h3>
        Alternative: Netlify
        <InfoTooltip content="Netlify is another popular hosting service, similar to Vercel. Its drag-and-drop feature is perfect for beginners - no command line needed! Like Vercel, it's free for personal projects and includes HTTPS and CDN." />
      </h3>
      <ol>
        <li>
          Visit{' '}
          <a href="https://app.netlify.com" target="_blank" rel="noopener noreferrer">
            app.netlify.com
          </a>
        </li>
        <li>
          Drag your <code>dist</code> folder to the browser
          <InfoTooltip content="After running 'pnpm build', find the 'dist' folder in your project directory. You can drag this entire folder from your file explorer directly onto the Netlify website. This is the simplest deployment method available - no technical knowledge required!" />
        </li>
        <li>Your app is instantly deployed!</li>
      </ol>
    </div>

    <div className="step-card">
      <h3>
        <span
          style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginRight: '0.5rem' }}
        >
          [Advanced]
        </span>
        Deploy to Cloudflare Workers
        <InfoTooltip content="Cloudflare Workers serves your built files from Cloudflare's global network, close to your users. This starter already includes a wrangler.jsonc config, so there is no server to manage: your dist folder is uploaded and served as static assets with automatic HTTPS." />
      </h3>
      <p>This starter ships with Cloudflare Workers config, so you can deploy right away.</p>

      <div className="warning-box">
        <strong>📋 Prerequisites:</strong> A free{' '}
        <a href="https://dash.cloudflare.com/sign-up" target="_blank" rel="noopener noreferrer">
          Cloudflare account
        </a>{' '}
        and Node.js 22 or newer
      </div>

      <h4>Log in to Cloudflare:</h4>
      <CodeBlock code={`npx wrangler login`} language="bash" />

      <h4>Preview with the Workers runtime:</h4>
      <CodeBlock code={`pnpm preview:worker`} language="bash" />

      <h4>Deploy:</h4>
      <CodeBlock code={`pnpm deploy`} language="bash" />
      <p>
        Wrangler prints your live <code>*.workers.dev</code> URL when the deploy finishes.
      </p>

      <div className="info-box">
        <strong>☁️ What you get:</strong>
        <ul>
          <li>Global CDN with automatic HTTPS and compression</li>
          <li>Client-side routing works out of the box (SPA fallback)</li>
          <li>
            Security and caching headers configured in <code>public/_headers</code>
          </li>
          <li>
            Automatic deploys on every push when you connect your repo in the Cloudflare dashboard
          </li>
        </ul>
      </div>
    </div>

    <div className="success-box">
      <strong>🚀 Congratulations!</strong> You've built and deployed your first Klever dApp!
    </div>

    <div className="step-card">
      <h3>🎓 What's Next?</h3>
      <div className="info-box">
        <strong>Ready to learn more? Here are your next steps:</strong>
        <ul>
          <li>
            📖 Learn about <strong>Smart Contracts</strong> - The backend of Web3 apps
          </li>
          <li>
            🎨 Explore <strong>Web3 UI Libraries</strong> - Pre-built components for dApps
          </li>
          <li>
            🔒 Study <strong>Web3 Security</strong> - Best practices for safe dApps
          </li>
          <li>
            👥 Join the <strong>Klever Community</strong> - Get help and share your projects
          </li>
        </ul>
      </div>

      <p style={{ marginTop: '1.5rem', textAlign: 'center' }}>
        <strong>Need help?</strong> Visit the{' '}
        <a href="https://forum.klever.org" target="_blank" rel="noopener noreferrer">
          Klever Forum
        </a>
      </p>
    </div>
  </div>
);
