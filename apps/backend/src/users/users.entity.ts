import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export type UserRole = 'citizen' | 'employee' | 'admin';
export type AuthProvider = 'uaepass' | 'ad';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  externalId: string; // Emirates ID (UAE Pass) OR AD GUID

  @Column()
  fullName: string;

  @Column({ nullable: true })
  email: string;

  @Column({ type: 'varchar', default: 'citizen' })
  role: UserRole;

  @Column({ type: 'varchar' })
  authProvider: AuthProvider;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;
}
