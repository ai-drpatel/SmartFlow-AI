import { Vehicle } from '@/types/simulation';

export class VehicleRenderer {
  public static render(ctx: CanvasRenderingContext2D, vehicles: Vehicle[]): void {
    const now = Date.now();

    for (const v of vehicles) {
      ctx.save();
      ctx.translate(v.pos.x, v.pos.y);
      ctx.rotate(v.angle); // Facing along positive X axis

      const length = v.h; // longitudinal length
      const width = v.w;  // lateral width
      const halfL = length / 2;
      const halfW = width / 2;

      // 1. Drop Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.beginPath();
      ctx.roundRect(-halfL + 2, -halfW + 3, length, width, 3);
      ctx.fill();

      // 2. Headlight beams (when moving forward)
      if (v.speed > 5) {
        this.drawHeadlightBeams(ctx, halfL, halfW, v.type === 'motorcycle');
      }

      // 3. Render specific vehicle category
      switch (v.type) {
        case 'car':
          this.drawCar(ctx, v, halfL, halfW);
          break;
        case 'bus':
          this.drawBus(ctx, v, halfL, halfW);
          break;
        case 'truck':
          this.drawTruck(ctx, v, halfL, halfW);
          break;
        case 'motorcycle':
          this.drawMotorcycle(ctx, v, halfL, halfW);
          break;
        case 'autorickshaw':
          this.drawAutoRickshaw(ctx, v, halfL, halfW);
          break;
        case 'emergency':
          this.drawEmergency(ctx, v, halfL, halfW, now);
          break;
      }

      // 4. Brake lights (active when stationary or decelerating)
      const isBraking = v.speed < 8;
      this.drawBrakeLights(ctx, halfL, halfW, isBraking);

      ctx.restore();
    }
  }

  private static drawHeadlightBeams(
    ctx: CanvasRenderingContext2D,
    halfL: number,
    halfW: number,
    isMotorcycle: boolean
  ): void {
    ctx.save();
    const beamGrad = ctx.createRadialGradient(
      halfL, 0, 2,
      halfL + 30, 0, 36
    );
    beamGrad.addColorStop(0, 'rgba(255, 255, 230, 0.28)');
    beamGrad.addColorStop(1, 'rgba(255, 255, 230, 0)');

    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    if (isMotorcycle) {
      ctx.moveTo(halfL, 0);
      ctx.lineTo(halfL + 35, -8);
      ctx.lineTo(halfL + 35, 8);
    } else {
      ctx.moveTo(halfL, -halfW + 2);
      ctx.lineTo(halfL + 45, -halfW - 12);
      ctx.lineTo(halfL + 45, halfW + 12);
      ctx.lineTo(halfL, halfW - 2);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  private static drawBrakeLights(
    ctx: CanvasRenderingContext2D,
    halfL: number,
    halfW: number,
    isBraking: boolean
  ): void {
    const lightColor = isBraking ? 'rgba(239, 68, 68, 0.95)' : 'rgba(185, 28, 28, 0.6)';
    ctx.fillStyle = lightColor;

    if (isBraking) {
      ctx.shadowColor = '#EF4444';
      ctx.shadowBlur = 8;
    }

    // Left and right rear lights
    ctx.fillRect(-halfL - 0.5, -halfW + 1.5, 2, 2.5);
    ctx.fillRect(-halfL - 0.5, halfW - 4, 2, 2.5);

    ctx.shadowBlur = 0; // reset shadow
  }

  private static drawCar(
    ctx: CanvasRenderingContext2D,
    v: Vehicle,
    halfL: number,
    halfW: number
  ): void {
    // Body
    ctx.fillStyle = v.color;
    ctx.beginPath();
    ctx.roundRect(-halfL, -halfW, v.h, v.w, 3.5);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Windshield & Glass cabin
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(-halfL + 5, -halfW + 2, v.h - 11, v.w - 4, 2);
    ctx.fill();

    // Roof
    ctx.fillStyle = v.color;
    ctx.beginPath();
    ctx.roundRect(-halfL + 8, -halfW + 2.5, v.h - 17, v.w - 5, 1.5);
    ctx.fill();

    // Front headlights
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(halfL - 1.5, -halfW + 1.5, 2, 2.5);
    ctx.fillRect(halfL - 1.5, halfW - 4, 2, 2.5);
  }

  private static drawBus(
    ctx: CanvasRenderingContext2D,
    v: Vehicle,
    halfL: number,
    halfW: number
  ): void {
    // Main Bus Body
    ctx.fillStyle = v.color;
    ctx.beginPath();
    ctx.roundRect(-halfL, -halfW, v.h, v.w, 4);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Front panoramic windshield
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(halfL - 7, -halfW + 2, 5.5, v.w - 4, 1.5);
    ctx.fill();

    // Side windows
    ctx.fillStyle = '#1e293b';
    const windowW = 4.5;
    const windowH = 1.8;
    for (let x = -halfL + 6; x < halfL - 9; x += windowW + 2) {
      ctx.fillRect(x, -halfW + 1, windowW, windowH);
      ctx.fillRect(x, halfW - 1 - windowH, windowW, windowH);
    }

    // Rear window
    ctx.fillRect(-halfL + 1.5, -halfW + 2.5, 2, v.w - 5);

    // Roof AC Unit
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fillRect(-6, -halfW + 4, 12, v.w - 8);

    // Front Headlights
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(halfL - 1, -halfW + 2, 1.5, 3);
    ctx.fillRect(halfL - 1, halfW - 5, 1.5, 3);
  }

  private static drawTruck(
    ctx: CanvasRenderingContext2D,
    v: Vehicle,
    halfL: number,
    halfW: number
  ): void {
    const cabLength = v.h * 0.34;
    const trailerLength = v.h * 0.62;

    // Cargo Trailer (Rear)
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.roundRect(-halfL, -halfW, trailerLength, v.w, 2);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Cargo Ribs
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    for (let x = -halfL + 4; x < -halfL + trailerLength - 3; x += 5) {
      ctx.beginPath();
      ctx.moveTo(x, -halfW + 1);
      ctx.lineTo(x, halfW - 1);
      ctx.stroke();
    }

    // Cab Section (Front)
    ctx.fillStyle = v.color;
    ctx.beginPath();
    ctx.roundRect(-halfL + trailerLength + 1, -halfW + 0.5, cabLength, v.w - 1, 3);
    ctx.fill();

    // Cab Windshield
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(halfL - 4.5, -halfW + 2.5, 3, v.w - 5);

    // Headlights
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(halfL - 1, -halfW + 1.5, 1.5, 2.5);
    ctx.fillRect(halfL - 1, halfW - 4, 1.5, 2.5);
  }

  private static drawMotorcycle(
    ctx: CanvasRenderingContext2D,
    v: Vehicle,
    halfL: number,
    _halfW: number
  ): void {
    // Wheels (Front & Rear)
    ctx.fillStyle = '#020617';
    ctx.fillRect(halfL - 4, -1.2, 4, 2.4);  // front wheel
    ctx.fillRect(-halfL, -1.2, 4.5, 2.4);  // rear wheel

    // Motorcycle Frame / Fuel Tank
    ctx.fillStyle = v.color;
    ctx.beginPath();
    ctx.roundRect(-halfL + 3, -2, v.h - 6, 4, 1.5);
    ctx.fill();

    // Handlebars
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(halfL - 5, -3.8, 1.5, 7.6);

    // Rider Helmet
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(-halfL + 6.5, 0, 2.6, 0, Math.PI * 2);
    ctx.fill();
    // Visor
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-halfL + 7.5, -1.8, 1.2, 3.6);

    // Headlight
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(halfL - 0.5, -1, 1, 2);
  }

  private static drawAutoRickshaw(
    ctx: CanvasRenderingContext2D,
    v: Vehicle,
    halfL: number,
    halfW: number
  ): void {
    // Auto-rickshaw signature wedge shape
    // Rear body is square, front narrows to single front wheel
    ctx.fillStyle = '#16a34a'; // classic green base
    ctx.beginPath();
    ctx.moveTo(-halfL, -halfW);
    ctx.lineTo(halfL - 5, -halfW + 1);
    ctx.lineTo(halfL, 0); // taper to front wheel
    ctx.lineTo(halfL - 5, halfW - 1);
    ctx.lineTo(-halfL, halfW);
    ctx.closePath();
    ctx.fill();

    // Yellow Canopy Roof
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.roundRect(-halfL + 2, -halfW + 1, v.h - 6, v.w - 2, 2.5);
    ctx.fill();

    // Windshield
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(halfL - 4.5, -halfW + 2.5, 2, v.w - 5);

    // Front single headlight
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(halfL - 0.5, -1.5, 1.5, 3);
  }

  private static drawEmergency(
    ctx: CanvasRenderingContext2D,
    v: Vehicle,
    halfL: number,
    halfW: number,
    now: number
  ): void {
    // Ambulance White Body
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(-halfL, -halfW, v.h, v.w, 3.5);
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Red Cross on roof
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-3, -halfW + 3, 6, v.w - 6);
    ctx.fillRect(-halfL + 8, -2, 10, 4);

    // Cabin Windshield
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(halfL - 6, -halfW + 2, 4, v.w - 4);

    // Alternating Red & Blue Strobe Lightbar on roof
    const strobeFreq = Math.floor(now / 110) % 2;
    const leftColor = strobeFreq === 0 ? '#ef4444' : '#3b82f6';
    const rightColor = strobeFreq === 0 ? '#3b82f6' : '#ef4444';

    ctx.save();
    ctx.shadowBlur = 10;

    ctx.fillStyle = leftColor;
    ctx.shadowColor = leftColor;
    ctx.fillRect(0, -halfW + 1.5, 3, 3);

    ctx.fillStyle = rightColor;
    ctx.shadowColor = rightColor;
    ctx.fillRect(0, halfW - 4.5, 3, 3);
    ctx.restore();

    // Headlights
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(halfL - 1, -halfW + 1.5, 1.5, 3);
    ctx.fillRect(halfL - 1, halfW - 4.5, 1.5, 3);
  }
}
