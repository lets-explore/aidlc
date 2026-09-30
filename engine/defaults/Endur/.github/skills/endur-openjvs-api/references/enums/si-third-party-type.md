# SI_THIRD_PARTY_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SI_THIRD_PARTY_TYPE extends java.lang.Enum< SI_THIRD_PARTY_TYPE >`

No class-level description documented.

## Constants

- `SI_THIRD_PARTY_TYPE_ACCOUNT_OWNER`
- `SI_THIRD_PARTY_TYPE_ACCOUNT_SERVICER`
- `SI_THIRD_PARTY_TYPE_ACCOUNT_WITH_INSTITUTION`
- `SI_THIRD_PARTY_TYPE_FINAL_BENEFICIARY`
- `SI_THIRD_PARTY_TYPE_FORWARDING_AGENT`
- `SI_THIRD_PARTY_TYPE_INSTRUCTED_AGENT`
- `SI_THIRD_PARTY_TYPE_INSTRUCTING_AGENT`
- `SI_THIRD_PARTY_TYPE_INTERMEDIARY_1`
- `SI_THIRD_PARTY_TYPE_INTERMEDIARY_2`
- `SI_THIRD_PARTY_TYPE_NONE`
- `SI_THIRD_PARTY_TYPE_NUM_TYPES`
- `SI_THIRD_PARTY_TYPE_ORDERING_INSTITUTION`
- `SI_THIRD_PARTY_TYPE_ULTIMATE_CREDITOR`
- `SI_THIRD_PARTY_TYPE_ULTIMATE_DEBTOR`

## Constructors

None documented.

## Methods

### `values`

```java
public static SI_THIRD_PARTY_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SI_THIRD_PARTY_TYPE c : SI_THIRD_PARTY_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SI_THIRD_PARTY_TYPE valueOf(java.lang.String name)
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
public static SI_THIRD_PARTY_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (SI_THIRD_PARTY_TYPE c : SI_THIRD_PARTY_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SI_THIRD_PARTY_TYPE.html`, `SI_THIRD_PARTY_TYPE_1.html`
