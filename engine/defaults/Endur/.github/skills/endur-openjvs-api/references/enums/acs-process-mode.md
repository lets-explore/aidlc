# ACS_PROCESS_MODE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ACS_PROCESS_MODE extends java.lang.Enum< ACS_PROCESS_MODE >`

No class-level description documented.

## Constants

- `ACS_PROCESS_MODE_CORRECTIVE`
- `ACS_PROCESS_MODE_CORRECTIVEOVERWRITE`
- `ACS_PROCESS_MODE_INTRA_DAY`
- `ACS_PROCESS_MODE_NORMAL`
- `ACS_PROCESS_MODE_PARTIAL`
- `ACS_PROCESS_MODE_PRECHECK`
- `ACS_PROCESS_MODE_RESETTODATE`

## Constructors

None documented.

## Methods

### `values`

```java
public static ACS_PROCESS_MODE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ACS_PROCESS_MODE c : ACS_PROCESS_MODE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ACS_PROCESS_MODE valueOf(java.lang.String name)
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
public static ACS_PROCESS_MODE fromInt(int id)
```

No description documented.

## Source examples

```java
for (ACS_PROCESS_MODE c : ACS_PROCESS_MODE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ACS_PROCESS_MODE.html`, `ACS_PROCESS_MODE_1.html`
