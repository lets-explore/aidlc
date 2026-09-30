# OFFSET_TRAN_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OFFSET_TRAN_TYPE extends java.lang.Enum< OFFSET_TRAN_TYPE >`

No class-level description documented.

## Constants

- `GENERATED_OFFSET`
- `NO_OFFSET`
- `ORIGINAL_OFFSET`
- `PASS_THRU_EXTERNAL`
- `PASS_THRU_INTERNAL`
- `PASS_THRU_OFFSET`

## Constructors

None documented.

## Methods

### `values`

```java
public static OFFSET_TRAN_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OFFSET_TRAN_TYPE c : OFFSET_TRAN_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OFFSET_TRAN_TYPE valueOf(java.lang.String name)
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
public static OFFSET_TRAN_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (OFFSET_TRAN_TYPE c : OFFSET_TRAN_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OFFSET_TRAN_TYPE.html`, `OFFSET_TRAN_TYPE_1.html`
