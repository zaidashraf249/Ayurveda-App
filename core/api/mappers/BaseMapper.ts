export interface BaseMapper<DTO, DomainModel> {
  toDomain(dto: DTO): DomainModel;
  toDTO?(domain: DomainModel): DTO;
}
