import { TypeormModule } from './typeorm.module';
import { Module } from '@nestjs/common';
import { TablesModule } from './tables/tables.module';

@Module({
  imports: [TypeormModule, TablesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
