import { Pedestrian } from '@/types/simulation';

export class PedestrianRenderer {
  public static render(ctx: CanvasRenderingContext2D, pedestrians: Pedestrian[]): void {
    for (const ped of pedestrians) {
      ctx.save();
      ctx.translate(ped.pos.x, ped.pos.y);

      // Subtle shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.beginPath();
      ctx.ellipse(1, 1.5, 4.5, 3, 0, 0, Math.PI * 2);
      ctx.fill();

      // Body (Shoulders / Torso)
      ctx.fillStyle = ped.color;
      ctx.beginPath();
      ctx.arc(0, 0, 3.8, 0, Math.PI * 2);
      ctx.fill();

      // Head
      ctx.fillStyle = '#FED7AA'; // skin tone
      ctx.beginPath();
      ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Hair
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.arc(0, -0.6, 2, 0, Math.PI);
      ctx.fill();

      ctx.restore();
    }
  }
}
