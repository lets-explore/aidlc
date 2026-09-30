# ECOM_ADV_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ECOM_ADV_TYPE extends java.lang.Enum< ECOM_ADV_TYPE >`

No class-level description documented.

## Constants

- `ECOM_ADV_ALL`
- `ECOM_ADV_ERROR`
- `ECOM_ADV_INFO`
- `ECOM_ADV_UNREACHABLE_TRANSPORT`
- `ECOM_ADV_WARN`

## Constructors

None documented.

## Methods

### `values`

```java
public static ECOM_ADV_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ECOM_ADV_TYPE c : ECOM_ADV_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ECOM_ADV_TYPE valueOf(java.lang.String name)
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
public static ECOM_ADV_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (ECOM_ADV_TYPE c : ECOM_ADV_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ECOM_ADV_TYPE.html`, `ECOM_ADV_TYPE_1.html`
