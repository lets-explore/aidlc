# NERC_TRANSACTION_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum NERC_TRANSACTION_TYPE extends java.lang.Enum< NERC_TRANSACTION_TYPE >`

No class-level description documented.

## Constants

- `NERC_TAG_TRANSACTION_TYPE_CAPACITY`
- `NERC_TAG_TRANSACTION_TYPE_DYNAMIC`
- `NERC_TAG_TRANSACTION_TYPE_EMERGENCY`
- `NERC_TAG_TRANSACTION_TYPE_LOSS_SUPPLY`
- `NERC_TAG_TRANSACTION_TYPE_NORMAL`
- `NERC_TAG_TRANSACTION_TYPE_PSEUDO_TIE`

## Constructors

None documented.

## Methods

### `values`

```java
public static NERC_TRANSACTION_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (NERC_TRANSACTION_TYPE c : NERC_TRANSACTION_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static NERC_TRANSACTION_TYPE valueOf(java.lang.String name)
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
public static NERC_TRANSACTION_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (NERC_TRANSACTION_TYPE c : NERC_TRANSACTION_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `NERC_TRANSACTION_TYPE.html`, `NERC_TRANSACTION_TYPE_1.html`
