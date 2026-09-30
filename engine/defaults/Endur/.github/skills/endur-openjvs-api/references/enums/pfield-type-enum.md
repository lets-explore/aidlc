# PFIELD_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PFIELD_TYPE_ENUM extends java.lang.Enum< PFIELD_TYPE_ENUM >`

No class-level description documented.

## Constants

- `PFIELD_TYPE_DATE`
- `PFIELD_TYPE_DATE_UNIQUE`
- `PFIELD_TYPE_DOUBLE`
- `PFIELD_TYPE_DOUBLE_UNIQUE`
- `PFIELD_TYPE_ENVIRONMENT`
- `PFIELD_TYPE_FILE_NAME`
- `PFIELD_TYPE_GROUP`
- `PFIELD_TYPE_INT`
- `PFIELD_TYPE_INT_UNIQUE`
- `PFIELD_TYPE_JVMARG_INT`
- `PFIELD_TYPE_JVMARG_STRING`
- `PFIELD_TYPE_MSEL`
- `PFIELD_TYPE_NONE`
- `PFIELD_TYPE_NUM_TYPES`
- `PFIELD_TYPE_NUM_UNIQUE_TYPES`
- `PFIELD_TYPE_OVERLAY`
- `PFIELD_TYPE_PASSWORD`
- `PFIELD_TYPE_PASSWORD_UNIQUE`
- `PFIELD_TYPE_REF_TABLE_MSEL`
- `PFIELD_TYPE_REF_TABLE_MSEL_UNIQUE`
- `PFIELD_TYPE_REF_TABLE_SSEL`
- `PFIELD_TYPE_REF_TABLE_SSEL_UNIQUE`
- `PFIELD_TYPE_SSEL`
- `PFIELD_TYPE_STRING`
- `PFIELD_TYPE_STRING_UNIQUE`
- `PFIELD_TYPE_UNIQUE`
- `PFIELD_TYPE_USER_MSEL`
- `PFIELD_TYPE_USER_MSEL_UNIQUE`
- `PFIELD_TYPE_USER_SSEL`
- `PFIELD_TYPE_USER_SSEL_UNIQUE`
- `PFIELD_TYPE_USER_TYPE_START`

## Constructors

None documented.

## Methods

### `values`

```java
public static PFIELD_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PFIELD_TYPE_ENUM c : PFIELD_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PFIELD_TYPE_ENUM valueOf(java.lang.String name)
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
public static PFIELD_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (PFIELD_TYPE_ENUM c : PFIELD_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PFIELD_TYPE_ENUM.html`, `PFIELD_TYPE_ENUM_1.html`
