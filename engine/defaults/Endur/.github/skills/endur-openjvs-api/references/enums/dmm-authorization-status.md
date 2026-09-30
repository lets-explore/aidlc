# DMM_AUTHORIZATION_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum DMM_AUTHORIZATION_STATUS extends java.lang.Enum< DMM_AUTHORIZATION_STATUS >`

No class-level description documented.

## Constants

- `AUTHORIZED_DMM_AUTHORIZATION_STATUS`
- `NONE_DMM_AUTHORIZATION_STATUS`
- `NOT_AUTHORIZED_DMM_AUTHORIZATION_STATUS`
- `PENDING_DMM_AUTHORIZATION_STATUS`

## Constructors

None documented.

## Methods

### `values`

```java
public static DMM_AUTHORIZATION_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DMM_AUTHORIZATION_STATUS c : DMM_AUTHORIZATION_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DMM_AUTHORIZATION_STATUS valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static DMM_AUTHORIZATION_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (DMM_AUTHORIZATION_STATUS c : DMM_AUTHORIZATION_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DMM_AUTHORIZATION_STATUS.html`, `DMM_AUTHORIZATION_STATUS_1.html`
