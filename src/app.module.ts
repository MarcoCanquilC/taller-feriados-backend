import { Module } from '@nestjs/common';
import { FeriadosModule } from './modules/feriados/feriados.module';

@Module({
  imports: [FeriadosModule],
})
export class AppModule {}
