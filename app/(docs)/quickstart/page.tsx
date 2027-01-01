import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Pick a GitHub branch and review it once before configuring automatic reviews.";
export const metadata = docMetadata("/quickstart", description);

export default function Page() {
  return (
    <DocPage
      href="/quickstart"
      title="Quickstart"
      description={description}
      toc={[
        { id: "access", title: "Get access" },
        { id: "demo", title: "Try a sample review" },
        { id: "connect", title: "Connect GitHub" },
        { id: "branch", title: "Review one branch" },
        { id: "result", title: "Read the first result" },
      ]}
    >
      <h2 id="access">Get access</h2>
      <p>Check <a href="https://infiniview.dev/home#waitlist">signup availability</a> on the public site. When signup is open, people 18 or older in the United States can sign up for free. Otherwise, you need an invitation. Joining the waitlist does not create an account or enroll you in a paid plan.</p>
      <p>If you have an account or an invitation, <a href="https://app.infiniview.dev/login">sign in</a> with the email address on your account or invitation. At <a href="https://infiniview.authkit.app">infiniview.authkit.app</a>, choose GitHub, Google, a passkey or a code sent to your email. No password is required.</p>
      <p>Confirm eligibility, read the terms and privacy notice, and review your data preferences. If the site takes you straight to Reviews, use <a href="https://infiniview.dev/home">the public home page</a> to get back to the site.</p>
      <h2 id="demo">Try a sample review</h2>
      <p>The <a href="https://infiniview.dev/preview">interactive demo</a> needs no account or GitHub connection. Start a simulated review, replay a calendar issue and compare the browser and load evidence. Try suppressing a finding or downloading a sample cryptography inventory.</p>
      <p>Use placeholder data. Demo settings and feedback stay in your tab. Choose <strong>Reset demo</strong> to return to the sample workspace.</p>
      <h2 id="connect">Connect GitHub</h2>
      <p>Connect your GitHub account and select a repository. If you install the GitHub App, check <a href="/github">Repository auto-review</a> first. Installed repositories can start automatic reviews by default. You can finish setup with a first scan or start one later from Reviews.</p>
      <h2 id="branch">Review one branch</h2>
      <ol>
        <li>Open <strong>Reviews</strong> and choose <strong>New review</strong>. Search for the repository by owner or name.</li>
        <li>Check the branch. Leave scope empty for the whole repository or enter up to 16 repository-relative file or directory paths, one per line. Use literal paths of up to 256 characters each, such as <code>apps/web</code>. A partial scan limits reported findings and cannot be compared with a full scan.</li>
        <li>Check the <a href="/safety">environment variables</a> before adding any values. Choose <strong>Start scan</strong>. A new scan uses your <a href="/billing">allowance</a>.</li>
      </ol>
      <h2 id="result">Read the first result</h2>
      <p>Open the run and check the branch, revision and coverage. <strong>Completed</strong> describes the run. Individual findings still need <a href="/findings">evidence review</a>. If setup failed, follow the <a href="/troubleshooting">troubleshooting guide</a>.</p>
      <p>For a code-only pass on a pull request, comment <code>@infiniview review --no-runtime</code>. See <a href="/github">GitHub commands</a> for permissions and other options.</p>
    </DocPage>
  );
}
