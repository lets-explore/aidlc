# PROVISIONAL_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PROVISIONAL_TYPE extends java.lang.Enum< PROVISIONAL_TYPE >`

No class-level description documented.

## Constants

- `CASH_PROV_TYPE`
- `CLEARING_PROV_TYPE`
- `EXECUTION_PROV_TYPE`
- `NO_PROV_TYPE`
- `OTC_CLEARING_PROV_TYPE`
- `OTC_PROV_TYPE`
- `SERVICE_PROV_TYPE`

## Constructors

None documented.

## Methods

### `values`

```java
public static PROVISIONAL_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PROVISIONAL_TYPE c : PROVISIONAL_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PROVISIONAL_TYPE valueOf(java.lang.String name)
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
public static PROVISIONAL_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (PROVISIONAL_TYPE c : PROVISIONAL_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PROVISIONAL_TYPE.html`, `PROVISIONAL_TYPE_1.html`
