import { Component, type ReactNode } from 'react';
import { Button } from './ui';

/*
  A page that fails to load must not take the app down with it.

  Without a boundary, a rejected page import unmounts everything, sidebar
  included, and leaves a white screen with no way back. src/lib/lazy.ts
  already clears the caches and reloads once, which cures the ordinary
  cause, a file renamed by a deploy. This is for when that has been tried
  and the page still will not load: say so, and leave the rest of the app
  standing so the owner can go somewhere else.
*/

type Props = { children: ReactNode; routeKey: string };
type State = { failed: boolean };

export default class PageBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidUpdate(prev: Props) {
    // A different page is a fresh chance: clear the failure and try it.
    if (prev.routeKey !== this.props.routeKey && this.state.failed) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="rounded-xl2 border border-line/12 bg-raised p-6">
        <h2 className="font-display text-[1.1rem] font-semibold text-ink">This page did not load</h2>
        <p className="prose-body mt-2">
          Its file is missing from the server, which usually means a release is still going out.
          The rest of the app is fine, so use the menu to go elsewhere, or try again in a minute.
        </p>
        <div className="mt-4">
          <Button variant="solid" size="sm" onClick={() => window.location.reload()}>
            Try again
          </Button>
        </div>
      </div>
    );
  }
}
