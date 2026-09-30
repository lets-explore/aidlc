# PARTY_ROLE_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PARTY_ROLE_TYPE extends java.lang.Enum< PARTY_ROLE_TYPE >`

No class-level description documented.

## Constants

- `AGREEMENT_ROLE`
- `CREDIT_OFFSET_ROLE`
- `CREDIT_ROLE`
- `NUM_PARTY_ROLE`
- `PR_NA`
- `PR_NONE`
- `SETTLEMENT_ROLE`

## Constructors

None documented.

## Methods

### `values`

```java
public static PARTY_ROLE_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PARTY_ROLE_TYPE c : PARTY_ROLE_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PARTY_ROLE_TYPE valueOf(java.lang.String name)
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
public static PARTY_ROLE_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (PARTY_ROLE_TYPE c : PARTY_ROLE_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PARTY_ROLE_TYPE.html`, `PARTY_ROLE_TYPE_1.html`
