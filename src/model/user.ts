import { DataTypes, Model, Optional } from "sequelize"

import {sequelize} from "../config/database"

interface IUserAttributes{
   Id         : number;
   Name       : string;
   Surname    : string;
   Patronymic : string | null;
   BirthDate  : Date;
   Email      : string;
   Password   : string;
   Salt       : string;
   Role       : number;
   IsActive   : boolean;
   IsBlocked  : boolean;
}



interface IUserCreationAttributes extends Optional<IUserAttributes, 'Id' | 'Patronymic' | 'Role' | 'IsActive'| 'IsBlocked'> {}

class User extends Model<IUserAttributes, IUserCreationAttributes> implements IUserAttributes {
   public Id!         : number;
   public Name!       : string;
   public Surname!    : string;
   public Patronymic! : string | null;
   public BirthDate!  : Date;
   public Email!      : string;
   public Password!   : string;
   public Salt!       : string;
   public Role!       : number;
   public IsActive!   : boolean;
   public IsBlocked!  : boolean;
}

User.init(
   {
      Id: {
         type: DataTypes.INTEGER,
         field: 'Id',
         primaryKey: true,
         autoIncrement: true
      },
      Name: {
         type: DataTypes.STRING(20),
         field: 'Name',
         allowNull: false
      },
      Surname: {
         type: DataTypes.STRING(20),
         field: 'Surname',
         allowNull: false
      },
      Patronymic: {
         type: DataTypes.STRING(30),
         field: 'Patronymic',
         allowNull: true,
         defaultValue: null
      },
      BirthDate: {
         type: DataTypes.DATEONLY,
         field: 'BirthDate',
         allowNull: false
      },
      Email: {
         type: DataTypes.STRING(50),
         field: 'Email',
         allowNull: false,
         unique: true,
         validate: {
            isEmail: true
         }
      },
      Password: {
         type: DataTypes.STRING(200),
         field: 'Password',
         allowNull: false
      },
      Salt: {
         type: DataTypes.STRING(15),
         field: 'Salt',
         allowNull: false
      },
      Role: {
         type: DataTypes.BOOLEAN,
         field: 'Role',
         allowNull: false,
         defaultValue: false
      },
      IsActive: {
         type: DataTypes.BOOLEAN,
         field: 'IsActive',
         allowNull: false,
         defaultValue: true
      },
      IsBlocked: {
         type: DataTypes.BOOLEAN,
         field: 'IsBlocked',
         allowNull: false,
         defaultValue: false
      }
   },
   {
      sequelize,
      tableName: 'users',
      modelName: 'User',
      timestamps: false,
      underscored: false,
      freezeTableName: true,
      indexes: [
      {
         unique: true,
         fields: ['Email']
      }
      ]
   }
);

export default User;