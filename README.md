# User API

## Регистрация
**POST** `/user/reg`
```json
{
  "name": "Иван",
  "surname": "Иванов",
  "patronymic": "Иванович",
  "birthDate": "2000-01-01",
  "email": "ivan@example.com",
  "password": "123456"
}
```
```json
{
  "token": "jwt_token",
  "expiresIn": "3600s",
  "message": "user registered successfully"
}
```

---

## Авторизация
**POST** `/user/login`
```json
{
  "email": "ivan@example.com",
  "password": "123456"
}
```
```json
{
  "token": "jwt_token",
  "expiresIn": "3600s",
  "message": "user login successfully"
}
```

---

## Обновить токен
**GET** `/user/auth`
```json
{
  "token": "new_jwt_token",
  "expiresIn": "3600s",
  "message": "token has been updated"
}
```

---

## Получить пользователя
**GET** `/user/get?id=5`
```json
{
  "name": "Иван",
  "surname": "Иванов",
  "patronymic": "Иванович",
  "birthDate": "2000-01-01",
  "email": "ivan@example.com",
  "role": "user",
  "isActive": true,
  "isBlocked": false
}
```

---

## Получить всех пользователей
**GET** `/user/getall`
```json
[
  {
    "name": "Иван",
    "surname": "Иванов",
    "patronymic": "Иванович",
    "birthDate": "2000-01-01",
    "email": "ivan@example.com",
    "role": "user",
    "isActive": true,
    "isBlocked": false
  }
]
```

---

## Заблокировать пользователя
**GET** `/user/blockuser?id=5&isBlock=true`
```json
{
  "msg": "user 5 block status has been changed to true"
}
```