"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
  children: ReactNode;
  title: string;
  description?: string;
};

type S = { error: Error | null };

export class AppErrorBoundary extends Component<Props, S> {
  state: S = { error: null };

  static getDerivedStateFromError(error: Error): S {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[AppErrorBoundary]", this.props.title, error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <Card className="border-red-500/25 bg-red-500/5">
          <CardContent className="space-y-3 p-5 text-sm">
            <div className="font-semibold text-foreground">{this.props.title}</div>
            <p className="text-muted-foreground">
              {this.props.description ??
                "حدث خطأ غير متوقع. يمكنك إعادة المحاولة أو متابعة بقية الصفحة إن توفرت."}
            </p>
            <Button type="button" variant="outline" size="sm" onClick={() => this.setState({ error: null })}>
              إعادة المحاولة
            </Button>
          </CardContent>
        </Card>
      );
    }
    return this.props.children;
  }
}
