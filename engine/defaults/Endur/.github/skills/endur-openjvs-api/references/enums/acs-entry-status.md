# ACS_ENTRY_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ACS_ENTRY_STATUS extends java.lang.Enum< ACS_ENTRY_STATUS >`

No class-level description documented.

## Constants

- `ACS_ENTRY_STATUS_AUTHORIZED`
- `ACS_ENTRY_STATUS_BLOCKED`
- `ACS_ENTRY_STATUS_DELETED`
- `ACS_ENTRY_STATUS_NONE`
- `ACS_ENTRY_STATUS_PENDING`
- `ACS_ENTRY_STATUS_POSTED`
- `ACS_ENTRY_STATUS_REVERSED`
- `ACS_ENTRY_STATUS_TEMPLATE`

## Constructors

None documented.

## Methods

### `values`

```java
public static ACS_ENTRY_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ACS_ENTRY_STATUS c : ACS_ENTRY_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ACS_ENTRY_STATUS valueOf(java.lang.String name)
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
public final int jvsValue()
```

No description documented.

### `fromInt`

```java
public static ACS_ENTRY_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (ACS_ENTRY_STATUS c : ACS_ENTRY_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ACS_ENTRY_STATUS.html`, `ACS_ENTRY_STATUS_1.html`
