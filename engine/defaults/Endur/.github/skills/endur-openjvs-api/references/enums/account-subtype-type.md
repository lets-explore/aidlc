# ACCOUNT_SUBTYPE_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ACCOUNT_SUBTYPE_TYPE extends java.lang.Enum< ACCOUNT_SUBTYPE_TYPE >`

No class-level description documented.

## Constants

- `ACCOUNT_SUBTYPE_MEMO_ACCOUNT`
- `ACCOUNT_SUBTYPE_NONE`
- `ACCOUNT_SUBTYPE_PHYSICAL_POOL`

## Constructors

None documented.

## Methods

### `values`

```java
public static ACCOUNT_SUBTYPE_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ACCOUNT_SUBTYPE_TYPE c : ACCOUNT_SUBTYPE_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ACCOUNT_SUBTYPE_TYPE valueOf(java.lang.String name)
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
public static ACCOUNT_SUBTYPE_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (ACCOUNT_SUBTYPE_TYPE c : ACCOUNT_SUBTYPE_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ACCOUNT_SUBTYPE_TYPE.html`
