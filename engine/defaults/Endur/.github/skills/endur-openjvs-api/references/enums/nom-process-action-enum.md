# NOM_PROCESS_ACTION_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum NOM_PROCESS_ACTION_ENUM extends java.lang.Enum< NOM_PROCESS_ACTION_ENUM >`

No class-level description documented.

## Constants

- `NOM_PROCESS_ACTION_ADD_TO_OLD_PATH`
- `NOM_PROCESS_ACTION_ADJUST_CURRENT_PATH`
- `NOM_PROCESS_ACTION_BATCH_DELETE`
- `NOM_PROCESS_ACTION_BATCH_UPDATE`
- `NOM_PROCESS_ACTION_CREATE_FROM_EXISTING`
- `NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE`
- `NOM_PROCESS_ACTION_CREATE_IMBALANCE_CASHOUT`
- `NOM_PROCESS_ACTION_DEALBRIDGE_UPDATE`
- `NOM_PROCESS_ACTION_DELETE`
- `NOM_PROCESS_ACTION_DELETE_IMBALANCE_CASHOUT`
- `NOM_PROCESS_ACTION_MANAGE_QUANTITIES`
- `NOM_PROCESS_ACTION_OVERRIDE_RATE`
- `NOM_PROCESS_ACTION_PROCESS_HOURLY`
- `NOM_PROCESS_ACTION_REPROCESS`
- `NOM_PROCESS_ACTION_SCHED_SERVICES`
- `NOM_PROCESS_ACTION_SCHED_SERVICES_DIRECT_UPDATE`
- `NOM_PROCESS_ACTION_VALIDATE_CONTRACT`

## Constructors

None documented.

## Methods

### `values`

```java
public static NOM_PROCESS_ACTION_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (NOM_PROCESS_ACTION_ENUM c : NOM_PROCESS_ACTION_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static NOM_PROCESS_ACTION_ENUM valueOf(java.lang.String name)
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
public static NOM_PROCESS_ACTION_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (NOM_PROCESS_ACTION_ENUM c : NOM_PROCESS_ACTION_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `NOM_PROCESS_ACTION_ENUM.html`, `NOM_PROCESS_ACTION_ENUM_1.html`
