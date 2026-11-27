import {
  Direction,
  SignalState,
  ROAD_HW,
} from '@/types/simulation';
import { STOP_LINE_OFFSET } from '@/utils/roadGeometry';

export class TrafficSignalRenderer {
  public static render(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    signals: SignalState[]
  ): void {
    const cx = width / 2;
    const cy = height / 2;

    for (const sig of signals) {
      switch (sig.dir) {
        case 'north':
          // North incoming is on East side (x > cx). Signal placed at East curb.
          this.drawSignalPost(ctx, cx + ROAD_HW + 8, cy - STOP_LINE_OFFSET - 14, sig, 'north');
          this.drawPedestrianSignalBadge(ctx, cx + ROAD_HW + 8, cy - STOP_LINE_OFFSET + 10, sig.pedSignal);
          break;

        case 'south':
          // South incoming is on West side (x < cx). Signal placed at West curb.
          this.drawSignalPost(ctx, cx - ROAD_HW - 8, cy + STOP_LINE_OFFSET + 14, sig, 'south');
          this.drawPedestrianSignalBadge(ctx, cx - ROAD_HW - 8, cy + STOP_LINE_OFFSET - 10, sig.pedSignal);
          break;

        case 'east':
          // East incoming is on South side (y > cy). Signal placed at South curb.
          this.drawSignalPost(ctx, cx + STOP_LINE_OFFSET + 14, cy + ROAD_HW + 8, sig, 'east');
          this.drawPedestrianSignalBadge(ctx, cx + STOP_LINE_OFFSET - 10, cy + ROAD_HW + 8, sig.pedSignal);
          break;

        case 'west':
          // West incoming is on North side (y < cy). Signal placed at North curb.
          this.drawSignalPost(ctx, cx - STOP_LINE_OFFSET - 14, cy - ROAD_HW - 8, sig, 'west');
          this.drawPedestrianSignalBadge(ctx, cx - STOP_LINE_OFFSET + 10, cy - ROAD_HW - 8, sig.pedSignal);
          break;
      }
    }
  }

  private static drawSignalPost(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    sig: SignalState,
    _approach: Direction
  ): void {
    ctx.save();
    ctx.translate(x, y);

    // 1. Signal Housing (Dark rounded rectangular box)
    const boxW = 18;
    const boxH = 46;

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(-boxW / 2, -boxH / 2, boxW, boxH, 4);
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 2. Three LED Lenses: Red (top), Yellow (middle), Green (bottom)
    const radius = 4.5;
    const spacing = 12.5;

    // Red lens
    this.drawLens(
      ctx,
      0,
      -spacing,
      radius,
      sig.color === 'red',
      '#EF4444',
      '#450a0a'
    );

    // Yellow lens
    this.drawLens(
      ctx,
      0,
      0,
      radius,
      sig.color === 'yellow',
      '#F59E0B',
      '#451a03'
    );

    // Green lens
    this.drawLens(
      ctx,
      0,
      spacing,
      radius,
      sig.color === 'green',
      '#22C55E',
      '#052e16'
    );

    // 3. Digital Countdown Badge above or below housing
    const timerText = `${Math.max(0, sig.timer)}s`;
    ctx.font = '600 9px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const textWidth = ctx.measureText(timerText).width;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.beginPath();
    ctx.roundRect(-textWidth / 2 - 4, -boxH / 2 - 14, textWidth + 8, 12, 3);
    ctx.fill();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.fillStyle = sig.color === 'green' ? '#22C55E' : sig.color === 'yellow' ? '#F59E0B' : '#EF4444';
    ctx.fillText(timerText, 0, -boxH / 2 - 8);

    ctx.restore();
  }

  private static drawLens(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    isActive: boolean,
    activeColor: string,
    inactiveColor: string
  ): void {
    ctx.save();
    if (isActive) {
      ctx.shadowColor = activeColor;
      ctx.shadowBlur = 12;
      ctx.fillStyle = activeColor;
    } else {
      ctx.fillStyle = inactiveColor;
    }

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private static drawPedestrianSignalBadge(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    pedSignal: 'walk' | 'wait'
  ): void {
    ctx.save();
    ctx.translate(x, y);

    const isWalk = pedSignal === 'walk';
    const text = isWalk ? 'WALK' : 'WAIT';
    const color = isWalk ? '#22C55E' : '#EF4444';

    ctx.font = '700 8px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.beginPath();
    ctx.roundRect(-14, -6, 28, 12, 2.5);
    ctx.fill();

    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.fillText(text, 0, 0);

    ctx.restore();
  }
}
