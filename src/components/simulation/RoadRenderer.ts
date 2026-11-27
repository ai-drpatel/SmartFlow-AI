import {
  LANE_W,
  LANES,
  ROAD_HW,
  CROSSWALK_W,
  SIDEWALK_W,
} from '@/types/simulation';
import { STOP_LINE_OFFSET } from '@/utils/roadGeometry';

export class RoadRenderer {
  public static render(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ): void {
    const cx = width / 2;
    const cy = height / 2;

    // 1. Surrounding Ground / City Base
    ctx.fillStyle = '#0a101d';
    ctx.fillRect(0, 0, width, height);

    // Subtle background grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // 2. Sidewalks along roads
    ctx.fillStyle = '#182438';
    // North-South sidewalk borders
    ctx.fillRect(cx - ROAD_HW - SIDEWALK_W, 0, SIDEWALK_W, height);
    ctx.fillRect(cx + ROAD_HW, 0, SIDEWALK_W, height);
    // East-West sidewalk borders
    ctx.fillRect(0, cy - ROAD_HW - SIDEWALK_W, width, SIDEWALK_W);
    ctx.fillRect(0, cy + ROAD_HW, width, SIDEWALK_W);

    // 3. Asphalt Roads
    ctx.fillStyle = '#121a29';
    // Vertical road (North-South)
    ctx.fillRect(cx - ROAD_HW, 0, ROAD_HW * 2, height);
    // Horizontal road (East-West)
    ctx.fillRect(0, cy - ROAD_HW, width, ROAD_HW * 2);

    // 4. Curbs (edge lines)
    ctx.strokeStyle = '#2d3f58';
    ctx.lineWidth = 2;
    // Four corner arcs
    this.drawCornerCurbs(ctx, cx, cy);

    // 5. Zebra Crossings (Pedestrian Crosswalks)
    this.drawZebraCrosswalks(ctx, cx, cy);

    // 6. Stop Lines
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3.5;

    // North approach stop line (incoming side: East side, x in [cx, cx + ROAD_HW])
    ctx.beginPath();
    ctx.moveTo(cx, cy - STOP_LINE_OFFSET);
    ctx.lineTo(cx + ROAD_HW, cy - STOP_LINE_OFFSET);
    ctx.stroke();

    // South approach stop line (incoming side: West side, x in [cx - ROAD_HW, cx])
    ctx.beginPath();
    ctx.moveTo(cx - ROAD_HW, cy + STOP_LINE_OFFSET);
    ctx.lineTo(cx, cy + STOP_LINE_OFFSET);
    ctx.stroke();

    // East approach stop line (incoming side: South side, y in [cy, cy + ROAD_HW])
    ctx.beginPath();
    ctx.moveTo(cx + STOP_LINE_OFFSET, cy);
    ctx.lineTo(cx + STOP_LINE_OFFSET, cy + ROAD_HW);
    ctx.stroke();

    // West approach stop line (incoming side: North side, y in [cy - ROAD_HW, cy])
    ctx.beginPath();
    ctx.moveTo(cx - STOP_LINE_OFFSET, cy - ROAD_HW);
    ctx.lineTo(cx - STOP_LINE_OFFSET, cy);
    ctx.stroke();

    // 7. Double Yellow Centerline Divider
    this.drawCenterlineDividers(ctx, cx, cy, width, height);

    // 8. Dashed Lane Dividers (White)
    this.drawLaneDividers(ctx, cx, cy, width, height);

    // 9. Lane Direction Arrows
    this.drawLaneArrows(ctx, cx, cy);
  }

  private static drawCornerCurbs(ctx: CanvasRenderingContext2D, cx: number, cy: number): void {
    const r = 12; // curb corner radius

    ctx.beginPath();
    // Top-Left corner
    ctx.moveTo(0, cy - ROAD_HW);
    ctx.lineTo(cx - ROAD_HW - r, cy - ROAD_HW);
    ctx.quadraticCurveTo(cx - ROAD_HW, cy - ROAD_HW, cx - ROAD_HW, cy - ROAD_HW - r);
    ctx.lineTo(cx - ROAD_HW, 0);

    // Top-Right corner
    ctx.moveTo(cx + ROAD_HW, 0);
    ctx.lineTo(cx + ROAD_HW, cy - ROAD_HW - r);
    ctx.quadraticCurveTo(cx + ROAD_HW, cy - ROAD_HW, cx + ROAD_HW + r, cy - ROAD_HW);
    ctx.lineTo(ctx.canvas.width, cy - ROAD_HW);

    // Bottom-Left corner
    ctx.moveTo(0, cy + ROAD_HW);
    ctx.lineTo(cx - ROAD_HW - r, cy + ROAD_HW);
    ctx.quadraticCurveTo(cx - ROAD_HW, cy + ROAD_HW, cx - ROAD_HW, cy + ROAD_HW + r);
    ctx.lineTo(cx - ROAD_HW, ctx.canvas.height);

    // Bottom-Right corner
    ctx.moveTo(cx + ROAD_HW, ctx.canvas.height);
    ctx.lineTo(cx + ROAD_HW, cy + ROAD_HW + r);
    ctx.quadraticCurveTo(cx + ROAD_HW, cy + ROAD_HW, cx + ROAD_HW + r, cy + ROAD_HW);
    ctx.lineTo(ctx.canvas.width, cy + ROAD_HW);
    ctx.stroke();
  }

  private static drawZebraCrosswalks(ctx: CanvasRenderingContext2D, cx: number, cy: number): void {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    const stripeW = 8;
    const stripeGap = 6;
    const barLen = CROSSWALK_W - 4;

    // North Crosswalk (y between cy - ROAD_HW - CROSSWALK_W and cy - ROAD_HW)
    const northY = cy - ROAD_HW - CROSSWALK_W + 2;
    for (let x = cx - ROAD_HW + 4; x < cx + ROAD_HW - 4; x += stripeW + stripeGap) {
      ctx.fillRect(x, northY, stripeW, barLen);
    }

    // South Crosswalk
    const southY = cy + ROAD_HW + 2;
    for (let x = cx - ROAD_HW + 4; x < cx + ROAD_HW - 4; x += stripeW + stripeGap) {
      ctx.fillRect(x, southY, stripeW, barLen);
    }

    // West Crosswalk (x between cx - ROAD_HW - CROSSWALK_W and cx - ROAD_HW)
    const westX = cx - ROAD_HW - CROSSWALK_W + 2;
    for (let y = cy - ROAD_HW + 4; y < cy + ROAD_HW - 4; y += stripeW + stripeGap) {
      ctx.fillRect(westX, y, barLen, stripeW);
    }

    // East Crosswalk
    const eastX = cx + ROAD_HW + 2;
    for (let y = cy - ROAD_HW + 4; y < cy + ROAD_HW - 4; y += stripeW + stripeGap) {
      ctx.fillRect(eastX, y, barLen, stripeW);
    }
  }

  private static drawCenterlineDividers(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    width: number,
    height: number
  ): void {
    ctx.strokeStyle = '#FBBF24'; // bright yellow divider
    ctx.lineWidth = 2;

    const stopOff = STOP_LINE_OFFSET;

    // North centerline
    ctx.beginPath();
    ctx.moveTo(cx - 2, 0);
    ctx.lineTo(cx - 2, cy - stopOff);
    ctx.moveTo(cx + 2, 0);
    ctx.lineTo(cx + 2, cy - stopOff);
    ctx.stroke();

    // South centerline
    ctx.beginPath();
    ctx.moveTo(cx - 2, cy + stopOff);
    ctx.lineTo(cx - 2, height);
    ctx.moveTo(cx + 2, cy + stopOff);
    ctx.lineTo(cx + 2, height);
    ctx.stroke();

    // West centerline
    ctx.beginPath();
    ctx.moveTo(0, cy - 2);
    ctx.lineTo(cx - stopOff, cy - 2);
    ctx.moveTo(0, cy + 2);
    ctx.lineTo(cx - stopOff, cy + 2);
    ctx.stroke();

    // East centerline
    ctx.beginPath();
    ctx.moveTo(cx + stopOff, cy - 2);
    ctx.lineTo(width, cy - 2);
    ctx.moveTo(cx + stopOff, cy + 2);
    ctx.lineTo(width, cy + 2);
    ctx.stroke();
  }

  private static drawLaneDividers(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    width: number,
    height: number
  ): void {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([10, 10]);

    const stopOff = STOP_LINE_OFFSET;

    // North road lane dividers (x = cx +/- 1*LANE_W and cx +/- 2*LANE_W)
    for (let l = 1; l < LANES; l++) {
      const off = l * LANE_W;
      // West side (outgoing)
      ctx.beginPath();
      ctx.moveTo(cx - off, 0);
      ctx.lineTo(cx - off, cy - stopOff);
      ctx.stroke();
      // East side (incoming)
      ctx.beginPath();
      ctx.moveTo(cx + off, 0);
      ctx.lineTo(cx + off, cy - stopOff);
      ctx.stroke();
    }

    // South road lane dividers
    for (let l = 1; l < LANES; l++) {
      const off = l * LANE_W;
      ctx.beginPath();
      ctx.moveTo(cx - off, cy + stopOff);
      ctx.lineTo(cx - off, height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + off, cy + stopOff);
      ctx.lineTo(cx + off, height);
      ctx.stroke();
    }

    // West road lane dividers (horizontal)
    for (let l = 1; l < LANES; l++) {
      const off = l * LANE_W;
      ctx.beginPath();
      ctx.moveTo(0, cy - off);
      ctx.lineTo(cx - stopOff, cy - off);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, cy + off);
      ctx.lineTo(cx - stopOff, cy + off);
      ctx.stroke();
    }

    // East road lane dividers (horizontal)
    for (let l = 1; l < LANES; l++) {
      const off = l * LANE_W;
      ctx.beginPath();
      ctx.moveTo(cx + stopOff, cy - off);
      ctx.lineTo(width, cy - off);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + stopOff, cy + off);
      ctx.lineTo(width, cy + off);
      ctx.stroke();
    }

    ctx.setLineDash([]); // Reset dashed style
  }

  private static drawLaneArrows(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number
  ): void {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';

    // North incoming approach arrows (placed 40px before stop line, heading South)
    const arrowDist = STOP_LINE_OFFSET + 32;

    // North Lane 2 (closest to divider): Right turn arrow
    this.drawTurnArrow(ctx, cx + 0.5 * LANE_W, cy - arrowDist, 'south', 'right');
    // North Lane 1 (middle): Straight arrow
    this.drawTurnArrow(ctx, cx + 1.5 * LANE_W, cy - arrowDist, 'south', 'straight');
    // North Lane 0 (outer): Left turn arrow
    this.drawTurnArrow(ctx, cx + 2.5 * LANE_W, cy - arrowDist, 'south', 'left');

    // South incoming approach arrows (heading North)
    this.drawTurnArrow(ctx, cx - 0.5 * LANE_W, cy + arrowDist, 'north', 'right');
    this.drawTurnArrow(ctx, cx - 1.5 * LANE_W, cy + arrowDist, 'north', 'straight');
    this.drawTurnArrow(ctx, cx - 2.5 * LANE_W, cy + arrowDist, 'north', 'left');

    // East incoming approach arrows (heading West)
    this.drawTurnArrow(ctx, cx + arrowDist, cy + 0.5 * LANE_W, 'west', 'right');
    this.drawTurnArrow(ctx, cx + arrowDist, cy + 1.5 * LANE_W, 'west', 'straight');
    this.drawTurnArrow(ctx, cx + arrowDist, cy + 2.5 * LANE_W, 'west', 'left');

    // West incoming approach arrows (heading East)
    this.drawTurnArrow(ctx, cx - arrowDist, cy - 0.5 * LANE_W, 'east', 'right');
    this.drawTurnArrow(ctx, cx - arrowDist, cy - 1.5 * LANE_W, 'east', 'straight');
    this.drawTurnArrow(ctx, cx - arrowDist, cy - 2.5 * LANE_W, 'east', 'left');
  }

  private static drawTurnArrow(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    heading: 'north' | 'south' | 'east' | 'west',
    type: 'left' | 'straight' | 'right'
  ): void {
    ctx.save();
    ctx.translate(x, y);

    let angle = 0;
    if (heading === 'south') angle = Math.PI;
    else if (heading === 'east') angle = Math.PI / 2;
    else if (heading === 'west') angle = -Math.PI / 2;

    ctx.rotate(angle);

    if (type === 'straight') {
      // Upward pointing arrow
      ctx.beginPath();
      ctx.moveTo(0, -9);
      ctx.lineTo(4, -4);
      ctx.lineTo(2, -4);
      ctx.lineTo(2, 9);
      ctx.lineTo(-2, 9);
      ctx.lineTo(-2, -4);
      ctx.lineTo(-4, -4);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'left') {
      // Left turn arrow
      ctx.beginPath();
      ctx.moveTo(-9, -2);
      ctx.lineTo(-4, -6);
      ctx.lineTo(-4, -3);
      ctx.lineTo(1, -3);
      ctx.quadraticCurveTo(3, -3, 3, 0);
      ctx.lineTo(3, 9);
      ctx.lineTo(0, 9);
      ctx.lineTo(0, 0);
      ctx.lineTo(-4, 0);
      ctx.lineTo(-4, 2);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'right') {
      // Right turn arrow
      ctx.beginPath();
      ctx.moveTo(9, -2);
      ctx.lineTo(4, -6);
      ctx.lineTo(4, -3);
      ctx.lineTo(-1, -3);
      ctx.quadraticCurveTo(-3, -3, -3, 0);
      ctx.lineTo(-3, 9);
      ctx.lineTo(0, 9);
      ctx.lineTo(0, 0);
      ctx.lineTo(4, 0);
      ctx.lineTo(4, 2);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }
}
