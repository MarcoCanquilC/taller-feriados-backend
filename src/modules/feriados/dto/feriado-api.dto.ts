export class FeriadoApiDto {
  date: string;
  title: string;
  type: string;
  inalienable: boolean;
  extra: string;
}

export class FeriadosApiResponseDto {
  status: string;
  data: FeriadoApiDto[];
}
