# INS_SOURCE_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INS_SOURCE_TYPE extends java.lang.Enum< INS_SOURCE_TYPE >`

No class-level description documented.

## Constants

- `INS_SOURCE_TYPE_CFLOW`
- `INS_SOURCE_TYPE_CONSTITUENT`
- `INS_SOURCE_TYPE_FX_DATA`
- `INS_SOURCE_TYPE_HYBRID_COMPONENT`
- `INS_SOURCE_TYPE_PARAM`
- `INS_SOURCE_TYPE_PROFILE`
- `INS_SOURCE_TYPE_PROFILE_DEFAULT`
- `INS_SOURCE_TYPE_RESET`
- `INS_SOURCE_TYPE_RESET_DEFAULT`
- `INS_SOURCE_TYPE_TRANSACTION`
- `NUM_INS_SOURCE_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static INS_SOURCE_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INS_SOURCE_TYPE c : INS_SOURCE_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INS_SOURCE_TYPE valueOf(java.lang.String name)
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
public static INS_SOURCE_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (INS_SOURCE_TYPE c : INS_SOURCE_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INS_SOURCE_TYPE.html`, `INS_SOURCE_TYPE_1.html`
